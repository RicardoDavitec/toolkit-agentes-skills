import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { applyReadings, parseDf } from './disk.mjs';

export function readDf(fixturePath) {
  if (fixturePath) return readFileSync(fixturePath, 'utf8');
  const run = spawnSync('df', ['-B1', '-PT'], { encoding: 'utf8' });
  if (run.status !== 0) throw new Error('df falhou');
  return run.stdout;
}

function loadHistory(historyFile) {
  if (!historyFile) return [];
  try {
    const parsed = JSON.parse(readFileSync(historyFile, 'utf8'));
    return Array.isArray(parsed.samples) ? parsed.samples : [];
  } catch (error) {
    if (error && error.code === 'ENOENT') return [];
    throw error;
  }
}

export function runProbe(config, dfText, now = new Date()) {
  const history = loadHistory(config.historyFile);
  const result = applyReadings(history, parseDf(dfText, now), { ...config, now });
  if (config.historyFile && !config.dryRun) {
    mkdirSync(dirname(config.historyFile), { recursive: true });
    writeFileSync(config.historyFile, `${JSON.stringify({ samples: result.history }, null, 2)}\n`);
  }
  return result;
}

function argument(name) {
  const index = process.argv.indexOf(name);
  if (index === -1) return undefined;
  return process.argv[index + 1];
}

function fail(message) {
  process.stdout.write(`${JSON.stringify({ ok: false, message })}\n`);
  process.exit(1);
}

function main() {
  try {
    const configPath = argument('--config');
    if (!configPath) fail('Informe --config.');
    const config = JSON.parse(readFileSync(configPath, 'utf8'));
    const nowArg = argument('--now');
    const now = nowArg ? new Date(nowArg) : new Date();
    if (Number.isNaN(now.getTime())) fail('Data --now invalida.');
    const result = runProbe(config, readDf(argument('--fixture')), now);
    const critical = result.reports.some((report) =>
      report.forecast.status === 'CRITICAL' || report.forecast.status === 'ALREADY_CRITICAL',
    );
    process.stdout.write(`${JSON.stringify({ ok: true, reports: result.reports }, null, 2)}\n`);
    process.exit(critical ? 2 : 0);
  } catch {
    fail('Falha ao ler disco ou configuracao.');
  }
}

const entry = process.argv[1];
if (entry && import.meta.url === pathToFileURL(entry).href) main();
