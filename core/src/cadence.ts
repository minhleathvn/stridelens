/**
 * Cadence in steps per minute.
 * Pure function: safe to unit-test on a laptop without a phone.
 */
export function cadenceSpm(stepCount: number, durationMs: number): number {
  if (!Number.isFinite(stepCount) || stepCount < 0) {
    throw new Error('stepCount must be a finite number >= 0');
  }
  if (!Number.isFinite(durationMs) || durationMs <= 0) {
    throw new Error('durationMs must be a finite number > 0');
  }
  return (stepCount / durationMs) * 60_000;
}
