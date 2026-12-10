export interface UsageSample {
  at: Date;
  usedGb: number;
}

export type ForecastModel = 'LINEAR' | 'EXPONENTIAL';

export type ForecastStatus =
  | 'OK'
  | 'WARNING'
  | 'CRITICAL'
  | 'ALREADY_CRITICAL'
  | 'NO_GROWTH'
  | 'INSUFFICIENT_DATA';

export interface ForecastOptions {
  capacityGb: number;
  criticalPercent: number;
  model?: ForecastModel;
  minSamples?: number;
  safetyK?: number;
  windowDays?: number;
  warningDays?: number;
  criticalDays?: number;
  minR2?: number;
  now?: Date;
}

export interface ForecastResult {
  status: ForecastStatus;
  model: ForecastModel;
  samplesUsed: number;
  rate: number | null;
  r2: number | null;
  currentUsedGb: number | null;
  currentPercent: number | null;
  daysToCritical: number | null;
  daysToFull: number | null;
  criticalDate: Date | null;
  message: string;
}

export interface FingerprintInput {
  module: string;
  type: string;
  message: string;
  location: string;
}

export interface VolumeReading {
  filesystem: string;
  fsType: string | null;
  mount: string;
  capacityGb: number;
  usedGb: number;
  at: Date;
}

export interface StoredSample {
  mount: string;
  at: string;
  usedGb: number;
  capacityGb: number;
}

export interface ProbeOptions {
  mounts?: string[];
  excludeTypes?: string[];
  model?: ForecastModel;
  criticalPercent?: number;
  minSamples?: number;
  safetyK?: number;
  windowDays?: number;
  warningDays?: number;
  criticalDays?: number;
  minR2?: number;
  now?: Date;
}

export interface MountReport {
  mount: string;
  capacityGb: number | null;
  forecast: ForecastResult;
}

export const ELEMENT_CODE: RegExp;
export function isElementCode(value: string): boolean;
export function sanitizeMessage(message: string): string;
export function normalizeLocation(location: string): string;
export function fingerprintOf(input: FingerprintInput): string;
export function linearFit(xs: number[], ys: number[]): { slope: number; intercept: number; r2: number } | null;
export function stdDev(values: number[]): number;
export function dailyRates(samples: UsageSample[]): number[];
export function zScore(value: number, history: number[]): number | null;
export function forecastCapacity(input: UsageSample[], options: ForecastOptions): ForecastResult;
export function parseDf(text: string, at?: Date): VolumeReading[];
export function selectReadings(
  readings: VolumeReading[],
  options?: { mounts?: string[]; excludeTypes?: string[] },
): VolumeReading[];
export function dayKey(value: string | Date): string;
export function upsertDailySample(history: StoredSample[], incoming: StoredSample): StoredSample[];
export function applyReadings(
  history: StoredSample[],
  readings: VolumeReading[],
  options?: ProbeOptions,
): { history: StoredSample[]; reports: MountReport[] };

export type Natureza = 'corretiva' | 'preventiva' | 'preditiva';

export interface RegistroCorretiva {
  ok: true;
  natureza: 'corretiva';
  codigo: string;
  ocorridoEm: string;
  mensagem: string;
}

export interface AvaliacaoPreventiva {
  ok: true;
  natureza: 'preventiva';
  codigo: string;
  venceu: boolean;
  prazoVencido: boolean;
  limiarAtingido: boolean;
}

export interface AvaliacaoPreditiva {
  ok: true;
  natureza: 'preditiva';
  codigo: string | null;
  forecast: ForecastResult;
}

export interface RecusaNatureza {
  ok: false;
  natureza: Natureza;
  motivo: string;
}

export const NATUREZAS: readonly Natureza[];
export function registrarCorretiva(input: {
  codigo?: string;
  ocorridoEm?: string | Date;
  mensagem?: string;
}): RegistroCorretiva | RecusaNatureza;
export function avaliarPreventiva(input: {
  codigo?: string;
  prazo?: string | Date;
  limiar?: number;
  valor?: number;
  now?: Date;
}): AvaliacaoPreventiva | RecusaNatureza;
export function avaliarPreditiva(
  amostras: UsageSample[],
  opcoes: ForecastOptions,
  codigo?: string | null,
): AvaliacaoPreditiva | RecusaNatureza;
