---
name: vvu-fft-integrity
description: Corrects and validates the predictive FFT path (TypeScript predictiveWatchdog.ts and Python vvu_predictive_watchdog.py). Use when computing spectral peaks, setting anomaly thresholds, displaying probabilities, or writing predictive events to the ledger.
---

# VVU FFT Integrity

## Known defects to fix first
- Frequency mapping uses `k * 2.8`. The correct mapping is `f_k = k * fs / N`, where `fs` is the sample rate and `N` the window length. Derive both from input; never hardcode.
- Hardcoded `failureProbability` values (0.87, 0.12) and "Probability: 87%" text. No probability may be shown unless a calibrated model produced it.
- Demo ledger events in `App.tsx` contain literal `fft_peak_hz`, `failure_probability`, `threshold_hz`. Remove or tag `SIMULATED`.
- Threshold rules differ: 50 % deviation in code, 6.0 Hz in the ledger event.

## Procedure
1. Write test vectors: sine waves at known frequencies (e.g. 5, 14.2, 30 Hz) at a stated fs and N. The computed peak must match within one bin width `fs/N`.
2. Add a Nyquist test: a tone above fs/2 must not appear at its true frequency.
3. Apply a window (Hann recommended) and state it in the output. Report bin width in Hz.
4. Use the same threshold rule and the same test vectors in TypeScript and Python. Divergence fails the build.
5. If the baseline is missing or shorter than the 72 h gate, return INCONCLUSIVE with the reason. Never fabricate a baseline.
6. Produce no probability. Output the peak, the baseline statistic, the deviation, and the verdict only.

## Required traits
- Signal processing: windowing, leakage, aliasing, Nyquist, bin resolution.
- Statistical discipline: knows that a single threshold on a single peak is not a validated detector.

## Evidence to produce
- Test output for all vectors, both languages.
- A diff showing removed literals.
- Statement of the window, fs, N, and bin width used.

## Out of bounds
- Training or claiming a predictive model. That is research and belongs to vvu-academic-validation.
