# Test strategy

Independent complex rotation recurrence checks all192 settings and 46,272 coordinate samples plus bounds, endpoint closure and invalid states. Eight hosted Chromium journeys across four widths and both motion preferences check actual SVG point-list geometry using angle addition, native slider keyboard, marker, touch/keyboard Apply, Undo/Reset, synchronized archive, local GET-only and overflow. 

## Verified evidence — 2027-01-01 UTC

Source commit tested: `12cc20fdde968bebf2c650e4ad21d3b14963ac29`.

| Gate | Result |
| --- | --- |
| [Pages workflow](https://github.com/brajesh31-dev/lissajous-line-atelier/actions/runs/53181075592) | Passed; verification job 164684711776, deploy job 164685103622 |
| Model suites | Two passed, zero failures |
| Browser journeys | Eight passed, four viewport widths × two motion preferences |
| [CodeQL](https://github.com/brajesh31-dev/lissajous-line-atelier/actions/runs/53181075576) | JavaScript/TypeScript and Actions analyses passed and uploaded |
| Additional independent oracle | 192 configurations, 324,096 assertions for periodic symmetry, bounds, exact probe consistency, aggregate coordinate invariants and endpoint closure |

The supplementary oracle checks bounded decorative coordinate properties independently; it is not a physical signal, sound or instrument measurement test.

## Actual deployed browser journey

The public trace desk was opened in a real browser. The default Weave graphic showed 241 actual SVG polyline points, index 0 at (240.00,150.00), and displayed endpoint distance zero. End moved the native range to index 240, with the actual marker within floating-point precision of the start. Changing the four select controls left the applied line intact until Apply. The 1:1 / 90° / 75 graphic then showed index 0 at (390.00,150.00); requesting index 1 produced actual marker attributes 389.9485987463336 and 151.9632711230905 and the rounded receipt (389.95,151.96). Undo restored Weave with the current marker index; Reset restored the original line and index zero. The rendered copper trace, axis guides and dark plate were inspected directly. No root horizontal overflow or application-origin console errors occurred.

GitHub showed zero open dependency vulnerability, malware, code scanning and secret scanning alerts, one main branch, no open pull requests and no open issues. These are observed counts, not security certification.

## Reproducing checks

Run `npm test` for the model tests. Install the pinned development-only browser tool as documented in the README and run `npm run test:browser` with `CHROMIUM_PATH` pointing to Chromium. The browser harness checks actual SVG points, marker position, keyboard and touch, draft/apply/undo/reset, archive readiness, responsive root fit and local GET-only routes with no real data, audio or outside services.
