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
