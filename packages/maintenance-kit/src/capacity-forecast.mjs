/** Previsao de capacidade. Funcoes puras: sem disco, sem banco, sem produto. */

const MS_PER_DAY = 86_400_000;

export function linearFit(xs, ys) {
  const n = xs.length;
  if (n < 2 || ys.length !== n) return null;

  let sx = 0;
  let sy = 0;
  let sxy = 0;
  let sxx = 0;
  for (let i = 0; i < n; i++) {
    sx += xs[i];
    sy += ys[i];
    sxy += xs[i] * ys[i];
    sxx += xs[i] * xs[i];
  }

  const den = n * sxx - sx * sx;
  if (den === 0) return null;

  const slope = (n * sxy - sx * sy) / den;
  const intercept = (sy - slope * sx) / n;
  const meanY = sy / n;
  let ssTot = 0;
  let ssRes = 0;
  for (let i = 0; i < n; i++) {
    const pred = slope * xs[i] + intercept;
    ssTot += (ys[i] - meanY) ** 2;
    ssRes += (ys[i] - pred) ** 2;
  }
  const r2 = ssTot === 0 ? 1 : 1 - ssRes / ssTot;
  return { slope, intercept, r2 };
}

export function stdDev(values) {
  const n = values.length;
  if (n < 2) return 0;
  const mean = values.reduce((a, b) => a + b, 0) / n;
  const variance = values.reduce((a, b) => a + (b - mean) ** 2, 0) / (n - 1);
  return Math.sqrt(variance);
}

export function dailyRates(samples) {
  const rates = [];
  for (let i = 1; i < samples.length; i++) {
    const dtDays = (samples[i].at.getTime() - samples[i - 1].at.getTime()) / MS_PER_DAY;
    if (dtDays > 0) {
      rates.push((samples[i].usedGb - samples[i - 1].usedGb) / dtDays);
    }
  }
  return rates;
}

function logDailyRates(samples) {
  const rates = [];
  for (let i = 1; i < samples.length; i++) {
    const dtDays = (samples[i].at.getTime() - samples[i - 1].at.getTime()) / MS_PER_DAY;
    if (dtDays > 0 && samples[i - 1].usedGb > 0 && samples[i].usedGb > 0) {
      rates.push(Math.log(samples[i].usedGb / samples[i - 1].usedGb) / dtDays);
    }
  }
  return rates;
}

export function zScore(value, history) {
  const sigma = stdDev(history);
  if (history.length < 2 || sigma === 0) return null;
  const mean = history.reduce((a, b) => a + b, 0) / history.length;
  return (value - mean) / sigma;
}

function empty(status, model, samplesUsed, message) {
  return {
    status,
    model,
    samplesUsed,
    rate: null,
    r2: null,
    currentUsedGb: null,
    currentPercent: null,
    daysToCritical: null,
    daysToFull: null,
    criticalDate: null,
    message,
  };
}

function classify(daysToCritical, warningDays, criticalDays) {
  if (daysToCritical <= criticalDays) return 'CRITICAL';
  if (daysToCritical <= warningDays) return 'WARNING';
  return 'OK';
}

export function forecastCapacity(input, options) {
  const model = options.model ?? 'LINEAR';
  const minSamples = options.minSamples ?? 5;
  const k = options.safetyK ?? 0;
  const warningDays = options.warningDays ?? 30;
  const criticalDays = options.criticalDays ?? 7;
  const minR2 = options.minR2 ?? 0.5;
  const now = options.now ?? new Date();

  if (!(options.capacityGb > 0)) {
    return empty('INSUFFICIENT_DATA', model, 0, 'Capacidade invalida.');
  }
  if (!(options.criticalPercent > 0 && options.criticalPercent <= 100)) {
    return empty('INSUFFICIENT_DATA', model, 0, 'Percentual critico invalido.');
  }

  let samples = input
    .filter((s) => Number.isFinite(s.usedGb) && s.usedGb >= 0 && !Number.isNaN(s.at.getTime()))
    .sort((a, b) => a.at.getTime() - b.at.getTime());

  if (options.windowDays && options.windowDays > 0) {
    const limit = now.getTime() - options.windowDays * MS_PER_DAY;
    samples = samples.filter((s) => s.at.getTime() >= limit);
  }

  if (samples.length < minSamples) {
    return empty(
      'INSUFFICIENT_DATA',
      model,
      samples.length,
      `Poucas amostras (${samples.length} de ${minSamples}).`,
    );
  }

  const t0 = samples[0].at.getTime();
  const xs = samples.map((s) => (s.at.getTime() - t0) / MS_PER_DAY);
  const last = samples[samples.length - 1];
  const limitGb = options.capacityGb * (options.criticalPercent / 100);
  const currentPercent = (last.usedGb / options.capacityGb) * 100;
  const base = {
    model,
    samplesUsed: samples.length,
    currentUsedGb: last.usedGb,
    currentPercent,
  };

  if (last.usedGb >= limitGb) {
    return {
      ...base,
      status: 'ALREADY_CRITICAL',
      rate: null,
      r2: null,
      daysToCritical: 0,
      daysToFull: null,
      criticalDate: now,
      message: `Uso atual (${currentPercent.toFixed(1)}%) ja atingiu o limite de ${options.criticalPercent}%.`,
    };
  }

  const lowConfidence = (fit, rate) => ({
    ...base,
    status: 'INSUFFICIENT_DATA',
    rate,
    r2: fit.r2,
    daysToCritical: null,
    daysToFull: null,
    criticalDate: null,
    message: `R2 ${fit.r2.toFixed(2)} abaixo de ${minR2}. Sem data de esgotamento.`,
  });

  if (model === 'LINEAR') {
    const fit = linearFit(xs, samples.map((s) => s.usedGb));
    if (!fit) {
      return empty('INSUFFICIENT_DATA', model, samples.length, 'Nao foi possivel ajustar a reta.');
    }
    const vEff = fit.slope + k * stdDev(dailyRates(samples));
    if (vEff <= 0) {
      return {
        ...base,
        status: 'NO_GROWTH',
        rate: vEff,
        r2: fit.r2,
        daysToCritical: null,
        daysToFull: null,
        criticalDate: null,
        message: 'Uso estavel ou em queda; sem previsao de limite.',
      };
    }
    if (fit.r2 < minR2) return lowConfidence(fit, vEff);
    const daysToCritical = (limitGb - last.usedGb) / vEff;
    const daysToFull = (options.capacityGb - last.usedGb) / vEff;
    const status = classify(daysToCritical, warningDays, criticalDays);
    return {
      ...base,
      status,
      rate: vEff,
      r2: fit.r2,
      daysToCritical,
      daysToFull,
      criticalDate: new Date(now.getTime() + daysToCritical * MS_PER_DAY),
      message: `Estimativa: ${daysToCritical.toFixed(1)} dias ate ${options.criticalPercent}% (modelo LINEAR, R2=${fit.r2.toFixed(2)}).`,
    };
  }

  if (samples.some((s) => s.usedGb <= 0)) {
    return empty('INSUFFICIENT_DATA', model, samples.length, 'Modelo exponencial exige uso maior que zero.');
  }
  const fit = linearFit(xs, samples.map((s) => Math.log(s.usedGb)));
  if (!fit) {
    return empty('INSUFFICIENT_DATA', model, samples.length, 'Nao foi possivel ajustar a curva.');
  }
  const rEff = fit.slope + k * stdDev(logDailyRates(samples));
  if (rEff <= 0) {
    return {
      ...base,
      status: 'NO_GROWTH',
      rate: rEff,
      r2: fit.r2,
      daysToCritical: null,
      daysToFull: null,
      criticalDate: null,
      message: 'Uso estavel ou em queda; sem previsao de limite.',
    };
  }
  if (fit.r2 < minR2) return lowConfidence(fit, rEff);
  const daysToCritical = Math.log(limitGb / last.usedGb) / rEff;
  const daysToFull = Math.log(options.capacityGb / last.usedGb) / rEff;
  const status = classify(daysToCritical, warningDays, criticalDays);
  return {
    ...base,
    status,
    rate: rEff,
    r2: fit.r2,
    daysToCritical,
    daysToFull,
    criticalDate: new Date(now.getTime() + daysToCritical * MS_PER_DAY),
    message: `Estimativa: ${daysToCritical.toFixed(1)} dias ate ${options.criticalPercent}% (modelo EXPONENTIAL, R2=${fit.r2.toFixed(2)}).`,
  };
}
