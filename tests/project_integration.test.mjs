import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, existsSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const cli = fileURLToPath(new URL('../bin/yz-toolkit.mjs', import.meta.url));
const studio = fileURLToPath(new URL('../studio/index.html', import.meta.url));
const invoke = (...args) => spawnSync(process.execPath, [cli, ...args], { encoding: 'utf8' });
test('project-local setup preserves existing game files and refuses overwrite', () => {
  const root = mkdtempSync(join(tmpdir(), 'yz-game-'));
  try {
    const project = join(root, 'My Game');
    mkdirSync(project);
    const original = '{"name":"my-game"}';
    writeFileSync(join(project, 'package.json'), original);
    const dest = join(project, 'YZ-Creator-Studio');
    const dry = invoke('init', project, '--dry-run');
    assert.equal(dry.status, 0, dry.stderr);
    assert.equal(JSON.parse(dry.stdout).dryRun, true);
    assert.equal(existsSync(dest), false);
    const first = invoke('init', project);
    assert.equal(first.status, 0, first.stderr);
    assert.deepEqual(JSON.parse(first.stdout).detected, ['package.json']);
    assert.equal(readFileSync(join(dest, 'index.html'), 'utf8'), readFileSync(studio, 'utf8'));
    assert.equal(JSON.parse(readFileSync(join(dest, 'project.json'), 'utf8')).mode, 'offline');
    assert.equal(readFileSync(join(project, 'package.json'), 'utf8'), original);
    writeFileSync(join(dest, 'index.html'), 'my custom work');
    assert.notEqual(invoke('init', project).status, 0);
    assert.equal(readFileSync(join(dest, 'index.html'), 'utf8'), 'my custom work');
    assert.notEqual(invoke('init', join(root, 'missing')).status, 0);
    assert.notEqual(invoke('init', project, '--force').status, 0);
  } finally { rmSync(root, { recursive: true, force: true }); }
});
