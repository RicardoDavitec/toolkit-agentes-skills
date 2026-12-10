import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { applyReadings, parseDf, upsertDailySample } from '../src/disk.mjs';

const DF = `Filesystem     Type  1B-blocks         Used    Available Use% Mounted on
/dev/sda1      ext4  100000000000  40000000000  60000000000  40% /
tmpfs          tmpfs   8000000000      1000000   7999000000   1% /dev/shm
/dev/sdb1      ext4   50000000000  10000000000  40000000000  20% /var/lib/docker
`;

test('separa os volumes e ignora tmpfs quando a lista nao e explicita', () => {
  const at = new Date('2026-12-10T12:00:00.000Z');
  const readings = parseDf(DF, at);
  assert.equal(readings.length, 3);
  assert.equal(readings[0].mount, '/');
  assert.ok(Math.abs(readings[0].usedGb - 40) < 0.001);
  assert.ok(Math.abs(readings[0].capacityGb - 100) < 0.001);

  const { reports } = applyReadings([], readings, {
    minSamples: 1,
    criticalPercent: 90,
    now: at,
  });
  const mounts = reports.map((report) => report.mount).sort();
  assert.deepEqual(mounts, ['/', '/var/lib/docker']);
});

test('dois volumes no mesmo hospedeiro nao misturam a serie', () => {
  const at = new Date('2026-12-10T12:00:00.000Z');
  const readings = parseDf(DF, at);
  const history = [
    { mount: '/', at: '2026-12-06T00:00:00.000Z', usedGb: 10, capacityGb: 100 },
    { mount: '/', at: '2026-12-07T00:00:00.000Z', usedGb: 20, capacityGb: 100 },
    { mount: '/', at: '2026-12-08T00:00:00.000Z', usedGb: 30, capacityGb: 100 },
    { mount: '/', at: '2026-12-09T00:00:00.000Z', usedGb: 35, capacityGb: 100 },
    { mount: '/var/lib/docker', at: '2026-12-06T00:00:00.000Z', usedGb: 10, capacityGb: 50 },
    { mount: '/var/lib/docker', at: '2026-12-07T00:00:00.000Z', usedGb: 10, capacityGb: 50 },
    { mount: '/var/lib/docker', at: '2026-12-08T00:00:00.000Z', usedGb: 10, capacityGb: 50 },
    { mount: '/var/lib/docker', at: '2026-12-09T00:00:00.000Z', usedGb: 10, capacityGb: 50 },
  ];
  const { reports } = applyReadings(history, readings, {
    mounts: ['/', '/var/lib/docker'],
    criticalPercent: 90,
    safetyK: 0,
    minR2: 0,
    now: at,
  });
  const root = reports.find((report) => report.mount === '/');
  const docker = reports.find((report) => report.mount === '/var/lib/docker');
  assert.ok(root && docker);
  assert.notEqual(root.forecast.status, 'INSUFFICIENT_DATA');
  assert.equal(docker.forecast.status, 'NO_GROWTH');
  assert.equal(root.forecast.samplesUsed, 5);
  assert.equal(docker.forecast.samplesUsed, 5);
});

test('o mesmo dia substitui a amostra daquele volume', () => {
  const first = upsertDailySample([], {
    mount: '/',
    at: '2026-12-10T01:00:00.000Z',
    usedGb: 10,
    capacityGb: 100,
  });
  const second = upsertDailySample(first, {
    mount: '/',
    at: '2026-12-10T18:00:00.000Z',
    usedGb: 12,
    capacityGb: 100,
  });
  assert.equal(second.length, 1);
  assert.equal(second[0].usedGb, 12);
});

test('volume pedido e ausente nao derruba os demais', () => {
  const at = new Date('2026-12-10T12:00:00.000Z');
  const { reports } = applyReadings([], parseDf(DF, at), {
    mounts: ['/', '/dados/ausente'],
    minSamples: 1,
    now: at,
  });
  const missing = reports.find((report) => report.mount === '/dados/ausente');
  assert.equal(missing?.forecast.status, 'INSUFFICIENT_DATA');
  assert.match(missing?.forecast.message ?? '', /ausente/);
});

test('a sonda grava o historico e devolve JSON', () => {
  const pasta = mkdtempSync(join(tmpdir(), 'mnt-probe-'));
  const fixture = join(pasta, 'df.txt');
  const config = join(pasta, 'config.json');
  const history = join(pasta, 'hist.json');
  writeFileSync(fixture, DF);
  writeFileSync(
    config,
    JSON.stringify({
      mounts: ['/'],
      minSamples: 5,
      historyFile: history,
      criticalPercent: 90,
    }),
  );
  const script = fileURLToPath(new URL('../src/probe-disk.mjs', import.meta.url));
  const run = spawnSync(
    process.execPath,
    [script, '--config', config, '--fixture', fixture, '--now', '2026-12-10T12:00:00.000Z'],
    { encoding: 'utf8' },
  );
  assert.equal(run.status, 0, run.stdout + run.stderr);
  const body = JSON.parse(run.stdout);
  assert.equal(body.ok, true);
  assert.equal(body.reports[0].mount, '/');
  const saved = JSON.parse(readFileSync(history, 'utf8'));
  assert.equal(saved.samples.length, 1);
  assert.equal(saved.samples[0].mount, '/');
});
