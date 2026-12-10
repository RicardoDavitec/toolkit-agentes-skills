import { forecastCapacity } from './capacity-forecast.mjs';

const GB = 1_000_000_000;

/** Le a saida de `df -B1 -P` ou `df -B1 -PT`. GB = bytes / 10^9. */
export function parseDf(text, at = new Date()) {
  const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length < 2) return [];
  const hasType = /\btype\b/i.test(lines[0]);
  const readings = [];

  for (const line of lines.slice(1)) {
    const tokens = line.trim().split(/\s+/);
    const useIdx = tokens.findIndex((token) => /^\d+%$/.test(token));
    if (useIdx < 3) continue;
    const capacityBytes = Number(tokens[useIdx - 3]);
    const usedBytes = Number(tokens[useIdx - 2]);
    if (!Number.isFinite(capacityBytes) || capacityBytes <= 0 || !Number.isFinite(usedBytes)) continue;
    const mount = tokens.slice(useIdx + 1).join(' ');
    if (!mount) continue;
    readings.push({
      filesystem: tokens[0],
      fsType: hasType ? tokens[1] : null,
      mount,
      capacityGb: capacityBytes / GB,
      usedGb: usedBytes / GB,
      at,
    });
  }
  return readings;
}

const DEFAULT_EXCLUDE = ['tmpfs', 'devtmpfs', 'overlay', 'squashfs'];

/** Lista explicita de mounts vence a exclusao por tipo. */
export function selectReadings(readings, options = {}) {
  const allow = (options.mounts ?? []).filter((mount) => mount.length > 0);
  const exclude = new Set((options.excludeTypes ?? DEFAULT_EXCLUDE).map((item) => item.toLowerCase()));
  return readings.filter((reading) => {
    if (allow.length > 0) return allow.includes(reading.mount);
    if (reading.fsType && exclude.has(reading.fsType.toLowerCase())) return false;
    return true;
  });
}

export function dayKey(value) {
  const date = typeof value === 'string' ? new Date(value) : value;
  return date.toISOString().slice(0, 10);
}

/** Uma amostra por volume e por dia UTC. O mesmo dia substitui a anterior. */
export function upsertDailySample(history, incoming) {
  const key = `${incoming.mount}|${dayKey(incoming.at)}`;
  const next = history.filter((sample) => `${sample.mount}|${dayKey(sample.at)}` !== key);
  next.push(incoming);
  next.sort((a, b) => a.mount.localeCompare(b.mount) || a.at.localeCompare(b.at));
  return next;
}

function absent(mount, model) {
  return {
    mount,
    capacityGb: null,
    forecast: {
      status: 'INSUFFICIENT_DATA',
      model,
      samplesUsed: 0,
      rate: null,
      r2: null,
      currentUsedGb: null,
      currentPercent: null,
      daysToCritical: null,
      daysToFull: null,
      criticalDate: null,
      message: 'Volume ausente na leitura.',
    },
  };
}

/** Acrescenta as leituras ao historico e prevê cada volume pedido. */
export function applyReadings(history, readings, options = {}) {
  const selected = selectReadings(readings, options);
  let next = history.slice();
  for (const reading of selected) {
    next = upsertDailySample(next, {
      mount: reading.mount,
      at: reading.at.toISOString(),
      usedGb: reading.usedGb,
      capacityGb: reading.capacityGb,
    });
  }

  const model = options.model ?? 'LINEAR';
  const wanted = (options.mounts ?? []).filter((mount) => mount.length > 0);
  const mounts = wanted.length > 0 ? wanted : [...new Set(selected.map((reading) => reading.mount))];
  const reports = [];

  for (const mount of mounts) {
    const series = next.filter((sample) => sample.mount === mount);
    const latest = [...selected].reverse().find((reading) => reading.mount === mount);
    const capacityGb = latest?.capacityGb ?? series.at(-1)?.capacityGb ?? null;
    if (capacityGb == null) {
      reports.push(absent(mount, model));
      continue;
    }
    const samples = series.map((sample) => ({
      at: new Date(sample.at),
      usedGb: sample.usedGb,
    }));
    reports.push({
      mount,
      capacityGb,
      forecast: forecastCapacity(samples, {
        capacityGb,
        criticalPercent: options.criticalPercent ?? 90,
        model,
        minSamples: options.minSamples,
        safetyK: options.safetyK,
        windowDays: options.windowDays,
        warningDays: options.warningDays,
        criticalDays: options.criticalDays,
        minR2: options.minR2,
        now: options.now ?? latest?.at,
      }),
    });
  }

  return { history: next, reports };
}
