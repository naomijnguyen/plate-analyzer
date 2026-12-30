# Test log

> Protects the plate analysis: calculations, ELISA curves and file reading.

**Latest result: Passed** · December 30, 2026 · version `4437f08`

| Suite | What it checks | Result | Passed | Failed | Skipped | Time |
|---|---|---|---|---|---|---|
| Analysis tests | Plate reading, statistics and ELISA curve fitting. | Passed | 14 | 0 | 0 | 0.3s |
| Browser tests | The page in a real browser. | Passed | 14 | 0 | 0 | 12.9s |

## Not covered yet

- Results have not been compared with a validated lab instrument or program.

## Every test

<details><summary>Analysis tests (14)</summary>

`npm test`

- Passed: full plates, column headers, row labels, CSV and scientific notation preserve coordinates
- Passed: missing, invalid, nonfinite and surplus wells are rejected rather than shifted
- Passed: map imports retain empty and quoted sample cells
- Passed: bounded ranges and case normalization
- Passed: hand-checkable sample statistics and undefined dispersion
- Passed: reference validation, overlap rejection, and exact well accounting
- Passed: 4PL recovers synthetic parameters and inverts known concentrations
- Passed: noisy unweighted fit agrees with independent SciPy 1.13.1 curve_fit
- Passed: ELISA averages repeat OD, interpolates once, then applies dilution
- Passed: reference correction is per well and does not double-apply dilution
- Passed: calibration-only results allow ungrouped samples
- Passed: invalid or ambiguous standards and dilutions are rejected
- Passed: technical repeat counts never become independent sample counts
- Passed: Welch and one-way ANOVA agree with independent SciPy 1.13.1 results

</details>

<details><summary>Browser tests (14)</summary>

`npm run test:browser`

- Passed: group charts use samples, support tests, and export a graph (desktop)
- Passed: ELISA handles repeats, dilution, range flags, and CSV exports locally (desktop)
- Passed: map imports stay separate from readings and edits invalidate results (desktop)
- Passed: calibration edits clear concentrations and invalid factors are rejected (desktop)
- Passed: group graphs are separate and preserve settings and results (desktop)
- Passed: ELISA graphs are separate and preserve settings and results (desktop)
- Passed: changed comparison settings and data clear graph annotations (desktop)
- Passed: group charts use samples, support tests, and export a graph (mobile)
- Passed: ELISA handles repeats, dilution, range flags, and CSV exports locally (mobile)
- Passed: map imports stay separate from readings and edits invalidate results (mobile)
- Passed: calibration edits clear concentrations and invalid factors are rejected (mobile)
- Passed: group graphs are separate and preserve settings and results (mobile)
- Passed: ELISA graphs are separate and preserve settings and results (mobile)
- Passed: changed comparison settings and data clear graph annotations (mobile)

</details>

## History

| Date | Version | Result | Passed | Failed | Skipped |
|---|---|---|---|---|---|
| 2026-12-30 10:32 | `4437f08` | Passed | 28 | 0 | 0 |
| 2026-12-30 10:29 | `7404ae1` | Passed | 15 | 0 | 0 |
