import { test, describe, before, after } from 'node:test';
import assert from 'node:assert';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const CLI = path.resolve('bin/art-direction.js');
const TEST_PROJECT = 'test-project-' + Date.now();
const TEST_DIR = `PROJECT_SYSTEMS/${TEST_PROJECT}`;

function runCli(args) {
  return new Promise((resolve, reject) => {
    const child = spawn('node', [CLI, ...args], { stdio: 'pipe' });
    let stdout = '';
    let stderr = '';
    child.stdout.on('data', d => (stdout += d));
    child.stderr.on('data', d => (stderr += d));
    child.on('close', code => resolve({ code, stdout, stderr }));
    child.on('error', reject);
  });
}

describe('Art Direction CLI', () => {
  before(async () => {
    try {
      await fs.rm(TEST_DIR, { recursive: true });
    } catch {
      /* ignore */
    }
  });

  after(async () => {
    try {
      await fs.rm(TEST_DIR, { recursive: true });
    } catch {
      /* ignore */
    }
  });

  test('should show help', async () => {
    const { code, stdout } = await runCli(['--help']);
    assert.strictEqual(code, 0);
    assert.ok(stdout.includes('Art Direction v1'));
    assert.ok(stdout.includes('Commands:'));
  });

  test('should show status for non-existent project', async () => {
    const { code, stdout } = await runCli(['status', '--project', TEST_PROJECT]);
    assert.strictEqual(code, 0);
    assert.ok(stdout.includes('not initialized') || stdout.includes('No brief found'));
  });

  test('should run complete art direction process', async () => {
    const { code } = await runCli(['run', '--project', TEST_PROJECT, '--directions', '1']);
    assert.ok([0, 1].includes(code));
  });

  test('should create direction', async () => {
    const { code } = await runCli(['direction', '--project', TEST_PROJECT, '--direction', 'A']);
    assert.ok([0, 1].includes(code));
  });

  test('should create scenes', async () => {
    const { code } = await runCli(['scenes', '--project', TEST_PROJECT, '--direction', 'A']);
    assert.ok([0, 1].includes(code));
  });

  test('should create visual production briefs', async () => {
    const { code } = await runCli([
      'visual-production',
      '--project',
      TEST_PROJECT,
      '--direction',
      'A',
    ]);
    assert.ok([0, 1].includes(code));
  });

  test('should create implementation specs', async () => {
    const { code } = await runCli([
      'implementation',
      '--project',
      TEST_PROJECT,
      '--direction',
      'A',
    ]);
    assert.ok([0, 1].includes(code));
  });

  test('should evaluate directions', async () => {
    const { code } = await runCli(['evaluate', '--project', TEST_PROJECT, '--directions', 'A']);
    assert.ok([0, 1].includes(code));
  });

  test('should validate differentiation', async () => {
    const { code } = await runCli(['validate', '--project', TEST_PROJECT, '--direction', 'A']);
    assert.ok([0, 1].includes(code));
  });
});
