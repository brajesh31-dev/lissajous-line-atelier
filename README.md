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

Independent complex-rotation recurrence checks all192 states, 46,272 actual samples, bounds and closure, and exact probe equality. Eight hosted Chromium journeys inspect every actual SVG point using an independent angle-addition identity, marker coordinates, native range keyboard, touch, draft/undo/reset, preset navigation readiness, responsive overflow and local GET-only. The actual [Pages workflow 53181075592](https://github.com/brajesh31-dev/lissajous-line-atelier/actions/runs/53181075592) passed two model suites and eight browser journeys at source commit `12cc20fdde968bebf2c650e4ad21d3b14963ac29`. [CodeQL](https://github.com/brajesh31-dev/lissajous-line-atelier/actions/runs/53181075576) successfully analyzed JavaScript/TypeScript and Actions. See [verification evidence](docs/TESTING.md).

## Scope

Original independent source and artwork, fictitious studio. Silent graphic mathematics only; no audio, signal application, physical guidance, client claims, uploads, persistence or external submissions. See [model](docs/MODEL.md), [design](docs/DESIGN.md), [testing](docs/TESTING.md), [security](SECURITY.md).

## Visit the trace desk

[Open the live line study](https://brajesh31-dev.github.io/lissajous-line-atelier/bench.html) or browse the [original artwork archive](https://brajesh31-dev.github.io/lissajous-line-atelier/work.html).

The Weave specimen begins with an actual copper-colored polyline drawn across a charcoal plate. The broad stage is held inside a slim rectangular border with softly dashed axes; a contrasting circular marker shows the active location along the sampled path. The point slider is placed directly beneath the image and a settings rail sits beside it.

1. In the opening two-to-three specimen, the point index 0 shows (240.00, 150.00). Move the native slider to its endpoint (240) to see the same position within numerical precision.
2. Select one horizontal and one vertical graphic cycle, 90° phase and extent 75. The original graphic remains unchanged until Apply, then the new line starts at (390.00, 150.00).
3. Move the native point slider to index 1 using the keyboard. The actual marker follows the second sampled point and the receipt displays (389.95, 151.96). The rest of the polyline remains unchanged while the marker moves.
4. Undo restores the previous applied line; the point index remains selected for the restored line. Reset restores Weave and index zero. The archive provides named study presets for exploring alternative shapes.

## Creative brief and accessibility

The visual grammar pairs dark negative space with a single copper trace, thin axis guides, generous margins and serif editorial typography. The controls and receipt remain text-labeled, so the information is accessible without relying on the copper color. Native controls support keyboard interaction; no timed animation or audio is used.

This is decorative mathematical line drawing only. Coordinates are graphic units, not measurements, signals, physical simulations or instructions. The display shows the 241 sampled points rather than claiming a continuous measured curve. Rounding is confined to the text receipt, and closure distance is computed from the endpoints rather than manually set to zero. No client data, input uploads, external services, export, persistence or audiovisual generation is included.

## Repository map

| Path | Purpose |
| --- | --- |
| `site/model.mjs` | Pure bounded decorative curve and sample calculation |
| `site/app.mjs` | Reversible native settings, SVG polyline and marker |
| `site/bench.html` | Main trace workspace and coordinate probe |
| `site/work.html` | Original illustrated study archive |
| `site/art/` | Seven original vector assets including the mark |
| `tests/model.test.mjs` | Independent complex-rotation oracle |
| `tests/browser.cjs` | Native browser geometry and state fixtures |

[Accessibility](docs/ACCESSIBILITY.md) · [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Notice](NOTICE.md)
