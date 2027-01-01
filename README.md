# Lissajous Line Atelier

An independent fictional graphic studio with a silent, genuine two-coordinate parametric line desk.

![Original copper trace study](site/art/cover.svg)

## Interaction

Choose horizontal and vertical integer coordinate cycles 1–4, horizontal phase offset 0°,45°,90°,135°, and graphic vertical extent 50/75/100. Apply commits the current draft; Undo restores up to 20 applied settings, Reset returns Weave. Native index range selects one of the 241 actual points. Four original graphic specimens initialize presets.

## Model

For i=0…240, let t=2πi/240. Compute x=240+150 sin(a×t+phase) and y=150+ay sin(b×t). Both coordinates share the parameter t, but have independently chosen integer cycle counts. Resulting traces are sampled polylines of 240 intervals. The endpoints coincide within numerical precision, because integer coordinate cycles repeat over one shared 2π interval. Endpoint distance is calculated, not forced.

```mermaid
flowchart LR
 A[Native draft] --> B[Apply]
 B --> C[241 coordinate samples]
 C --> D[Actual SVG polyline]
 C --> E[Endpoint distance]
 F[Native index range] --> G[Sample marker]
 C --> G
```

The SVG uses full numeric coordinates. Round point receipt to two places and closure distance to eight places only for display. Index probe is a real sample, not an animation. All coordinates describe decorative drawings, not any physical system or sound.

## Verify

```sh
npm test
npm install --no-save --no-package-lock --ignore-scripts --no-audit --no-fund playwright@1.62.1
CHROMIUM_PATH=/path/to/chrome npm run test:browser
```

Independent complex-rotation recurrence checks all192 states, 46,272 actual samples, bounds and closure, and exact probe equality. Eight hosted Chromium journeys inspect every actual SVG point using an independent angle-addition identity, marker coordinates, native range keyboard, touch, draft/undo/reset, preset navigation readiness, responsive overflow and local GET-only. Hosted pending.

## Scope

Original independent source and artwork, fictitious studio. Silent graphic mathematics only; no audio, signal application, physical guidance, client claims, uploads, persistence or external submissions. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).
