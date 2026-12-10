#!/usr/bin/env node
/**
 * 语言包校验（可在贡献者 PR 的 CI 里独立运行，不依赖应用代码）
 *
 * 用法：
 *   node scripts/i18n/check-locales.mjs                 # 自动定位 locales 目录
 *   node scripts/i18n/check-locales.mjs --dir i18n/locales
 *
 * 检查项：
 *   1. 所有 JSON 可解析；
 *   2. 以 en-US 为基准，各命名的键集合一致（缺失 / 多余）；
 *   3. 插值占位符一致（{{app}} / {name} / %s 等）；
 *   4. 若本地存在 Slint 源码，校验各语言 slint.json 覆盖了代码里用到的英文原文；
 *   5. 若本地存在 tauri.conf.json，校验各语言的 menu/tray/categories/messages 已打进资源包。
 *
 * 退出码 0 = 通过，1 = 有错误。
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const DESKTOP_ROOT = path.resolve(HERE, '../..');
const REFERENCE = 'en-US';
const REQUIRED_TAURI_RESOURCES = ['menu.json', 'tray.json', 'categories.json', 'messages.json'];

const args = process.argv.slice(2);
const dirArgIndex = args.indexOf('--dir');
const explicitDir = dirArgIndex >= 0 ? args[dirArgIndex + 1] : undefined;

function resolveLocalesDir() {
    if (explicitDir) return path.resolve(process.cwd(), explicitDir);
    const inSource = path.join(DESKTOP_ROOT, 'src/i18n/locales');
    if (fs.existsSync(inSource)) return inSource;
    const inBranch = path.resolve(process.cwd(), 'i18n/locales');
    if (fs.existsSync(inBranch)) return inBranch;
    return inSource;
}

const LOCALES_DIR = resolveLocalesDir();
const errors = [];
const notes = [];

function fail(message) {
    errors.push(message);
}

function flatten(value, prefix, out) {
    if (Array.isArray(value)) {
        out.set(prefix, JSON.stringify(value));
        return;
    }
    if (value && typeof value === 'object') {
        for (const [key, child] of Object.entries(value)) {
            flatten(child, prefix ? `${prefix}.${key}` : key, out);
        }
        return;
    }
    out.set(prefix, value);
}

function readJson(file) {
    try {
        return JSON.parse(fs.readFileSync(file, 'utf8'));
    } catch (error) {
        fail(`${path.relative(LOCALES_DIR, file)}: JSON 解析失败 — ${error.message}`);
        return undefined;
    }
}

const PH_PATTERN = /\{\{[^}]+\}\}|\{[a-zA-Z0-9_]+\}|%[sd]/g;
function placeholders(text) {
    if (typeof text !== 'string') return '';
    return (text.match(PH_PATTERN) || []).sort().join('|');
}

function listLocales() {
    if (!fs.existsSync(LOCALES_DIR)) {
        fail(`找不到 locales 目录: ${LOCALES_DIR}`);
        return [];
    }
    return fs
        .readdirSync(LOCALES_DIR, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name)
        .sort();
}

const locales = listLocales();
if (!locales.includes(REFERENCE)) {
    fail(`缺少基准语言 ${REFERENCE}`);
}

/** 读取某语言的 {namespace: Map<key, value>} */
function loadLocale(code) {
    const result = new Map();
    const dir = path.join(LOCALES_DIR, code);
    for (const file of fs.readdirSync(dir)) {
        if (!file.endsWith('.json')) continue;
        const data = readJson(path.join(dir, file));
        if (data === undefined) continue;
        const ns = file.slice(0, -'.json'.length);
        const flat = new Map();
        flatten(data, '', flat);
        result.set(ns, flat);
        if (ns === 'slint') {
            for (const [key, value] of flat) {
                if (typeof value !== 'string') {
                    fail(`${code}/slint.json: "${key}" 必须是字符串`);
                }
            }
        }
    }
    return result;
}

const loaded = new Map(locales.map((code) => [code, loadLocale(code)]));
const reference = loaded.get(REFERENCE);

for (const code of locales) {
    if (code === REFERENCE) continue;
    const current = loaded.get(code);
    for (const [ns, refKeys] of reference) {
        if (ns === 'slint') continue; // slint 只有部分语言有，单独校验
        const keys = current.get(ns);
        if (!keys) {
            notes.push(`${code}: 缺少命名空间 ${ns}（将回落到 ${REFERENCE}）`);
            continue;
        }
        const missing = [...refKeys.keys()].filter((key) => !keys.has(key));
        const extra = [...keys.keys()].filter((key) => !refKeys.has(key));
        if (missing.length) {
            fail(`${code}/${ns}.json: 缺少 ${missing.length} 个键 — ${missing.slice(0, 5).join(', ')}${missing.length > 5 ? ' …' : ''}`);
        }
        if (extra.length) {
            fail(`${code}/${ns}.json: 多出 ${extra.length} 个键 — ${extra.slice(0, 5).join(', ')}${extra.length > 5 ? ' …' : ''}`);
        }
        const mismatched = [];
        for (const [key, refValue] of refKeys) {
            if (!keys.has(key)) continue;
            const a = placeholders(refValue);
            const b = placeholders(keys.get(key));
            if (a !== b) mismatched.push(`${key} (${a || '∅'} vs ${b || '∅'})`);
        }
        if (mismatched.length) {
            fail(`${code}/${ns}.json: ${mismatched.length} 处占位符不一致 — ${mismatched.slice(0, 5).join('; ')}${mismatched.length > 5 ? ' …' : ''}`);
        }
    }
    for (const ns of current.keys()) {
        if (!reference.has(ns) && ns !== 'slint') {
            fail(`${code}/${ns}.json: ${REFERENCE} 没有对应命名空间`);
        }
    }
}

// 4. Slint 词表覆盖（仅在源码仓库内有效）
const rustRoot = path.join(DESKTOP_ROOT, 'src-tauri/src');
if (fs.existsSync(rustRoot)) {
    const englishKeys = new Set();
    const pattern = /(?<![\w.])tr\(\s*"((?:[^"\\]|\\.)*)"\s*,\s*"((?:[^"\\]|\\.)*)"/g;
    const visit = (dir) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                visit(full);
                continue;
            }
            if (!entry.name.endsWith('.rs')) continue;
            let source = fs.readFileSync(full, 'utf8');
            // 测试模块里的占位词（如 "Not In Table"）不是真实文案
            const testIndex = source.indexOf('#[cfg(test)]');
            if (testIndex >= 0) source = source.slice(0, testIndex);
            // 注释里的示例代码不算真实文案
            source = source
                .split('\n')
                .filter((line) => !line.trimStart().startsWith('//'))
                .join('\n');
            let match;
            while ((match = pattern.exec(source)) !== null) {
                englishKeys.add(match[2].replace(/\\"/g, '"'));
            }
        }
    };
    visit(rustRoot);
    for (const [code, namespaces] of loaded) {
        const table = namespaces.get('slint');
        if (!table) continue;
        const missing = [...englishKeys].filter((key) => !table.has(key));
        if (missing.length) {
            fail(`${code}/slint.json: 缺少 ${missing.length} 条词表 — ${missing.slice(0, 5).join(' | ')}${missing.length > 5 ? ' …' : ''}`);
        }
        const extra = [...table.keys()].filter((key) => !englishKeys.has(key));
        if (extra.length) {
            notes.push(`${code}/slint.json: ${extra.length} 条词表在代码中已不再使用（可清理）`);
        }
    }
} else {
    notes.push('未找到 Rust 源码，跳过面板词表覆盖检查（在语言包分支上属于正常情况）');
}

// 5. tauri 资源打包（仅源码仓库）
const tauriConf = path.join(DESKTOP_ROOT, 'src-tauri/tauri.conf.json');
if (fs.existsSync(tauriConf)) {
    let resources = {};
    try {
        const conf = JSON.parse(fs.readFileSync(tauriConf, 'utf8'));
        resources = conf?.bundle?.resources;
    } catch (error) {
        fail(`tauri.conf.json 解析失败 — ${error.message}`);
    }
    if (resources) {
        const listed = new Set(Object.values(resources || {}));
        for (const code of locales) {
            for (const file of REQUIRED_TAURI_RESOURCES) {
                if (!fs.existsSync(path.join(LOCALES_DIR, code, file))) continue;
                const target = `i18n/locales/${code}/${file}`;
                if (!listed.has(target)) {
                    fail(`tauri.conf.json: 缺少资源映射 "${target}"（否则运行时读不到该语言）`);
                }
            }
        }
    }
}

// 报告
console.log(`语言包目录: ${LOCALES_DIR}`);
console.log(`语言: ${locales.join(', ')}`);
for (const note of notes) console.log(`  · ${note}`);

if (errors.length) {
    console.error(`\n❌ 发现 ${errors.length} 个问题:`);
    for (const error of errors) console.error(`  - ${error}`);
    process.exit(1);
}

console.log('\n✅ 语言包校验通过');
