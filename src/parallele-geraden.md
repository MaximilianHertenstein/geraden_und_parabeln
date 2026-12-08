---
title: Parallele Geraden
toc: true
---

# Parallele Geraden

Wir vergleichen zwei Geraden:

**f: y = 2 · x − 3**  
**g: y = 2 · x − 1**

## 1. Die Wertetabelle

Wir setzen dieselben x-Werte in beide Gleichungen ein.

```js
import * as Inputs from "npm:@observablehq/inputs";
import {koordinatensystem} from "./koordinatensystem.js";
```

```js
{
  const xs = [-2, -1, 0, 1, 2];
  display(html`<table aria-label="Wertetabelle der Geraden"><tbody>
    <tr><th scope="row">x</th>${xs.map((x) => html`<td>${x}</td>`)}</tr>
    <tr><th scope="row">y von f</th>${xs.map((x) => html`<td>${2 * x - 3}</td>`)}</tr>
    <tr><th scope="row">y von g</th>${xs.map((x) => html`<td>${2 * x - 1}</td>`)}</tr>
    <tr><th scope="row">Abstand</th>${xs.map((x) => html`<td>${Math.abs((2 * x - 3) - (2 * x - 1))}</td>`)}</tr>
  </tbody></table>`);
}
```

Bei **x = 0** ist f = -3 und g = -1. Der Abstand ist:

**-1 − (-3) = 2**

Bei **x = 1** ist f = -1 und g = 1. Der Abstand ist wieder:

**1 − (-1) = 2**

Der Abstand bleibt gleich.

## 2. Die Zeichnung

```js
{
  const f = [{x: -8, y: 2 * -8 - 3}, {x: 8, y: 2 * 8 - 3}];
  const g = [{x: -8, y: 2 * -8 - 1}, {x: 8, y: 2 * 8 - 1}];
  display(koordinatensystem(Plot, {
    width,
    x: {domain: [-8, 8]},
    y: {domain: [-8, 8]},
    marks: [
      Plot.line(f, {x: "x", y: "y", stroke: "#2563eb", strokeWidth: 4, clip: true}),
      Plot.line(g, {x: "x", y: "y", stroke: "#dc2626", strokeWidth: 3, strokeDasharray: "6,3", clip: true})
    ]
  }));
}
```

Beide Geraden haben die gleiche Steigung: **m = 2**. Sie gehen gleich stark nach oben.

Die y-Achsenabschnitte sind verschieden:

- f startet bei (0 | -3).
- g startet bei (0 | -1).

Darum liegen die Geraden nebeneinander. Sie schneiden sich nicht.

## 3. Das erkennst du an der Tabelle

Bei f und g ändert sich y immer um **2**, wenn x um 1 größer wird. Beide Tabellen haben also dieselbe Steigung.

Der Abstand bleibt bei jedem x-Wert gleich **2**. Deshalb sind die Geraden parallel.

## Das Beispiel verändern

Ändere die Werte mit den Schiebereglern. Die Gleichungen, die Tabelle und die Zeichnung ändern sich mit.

```js
const fm = view(Inputs.range([-3, 3], {value: 2, step: 1, label: "Steigung von f"}));
```

```js
const fb = view(Inputs.range([-4, 4], {value: -3, step: 1, label: "y-Achsenabschnitt von f"}));
```

```js
const gm = view(Inputs.range([-3, 3], {value: 2, step: 1, label: "Steigung von g"}));
```

```js
const gb = view(Inputs.range([-4, 4], {value: -1, step: 1, label: "y-Achsenabschnitt von g"}));
```

**f: y = ${fm} · x ${fb < 0 ? "−" : "+"} ${Math.abs(fb)}**  
**g: y = ${gm} · x ${gb < 0 ? "−" : "+"} ${Math.abs(gb)}**

```js
{
  const xs = [-2, -1, 0, 1, 2];
  display(html`<table aria-label="Veränderbare Wertetabelle"><tbody>
    <tr><th scope="row">x</th>${xs.map((x) => html`<td>${x}</td>`)}</tr>
    <tr><th scope="row">y von f</th>${xs.map((x) => html`<td>${fm * x + fb}</td>`)}</tr>
    <tr><th scope="row">y von g</th>${xs.map((x) => html`<td>${gm * x + gb}</td>`)}</tr>
    <tr><th scope="row">Abstand</th>${xs.map((x) => html`<td>${Math.abs((fm * x + fb) - (gm * x + gb))}</td>`)}</tr>
  </tbody></table>`);
}
```

## Allgemein

- Gleiche Steigung und verschiedene y-Achsenabschnitte: Die Geraden sind parallel.
- Gleiche Steigung und gleicher y-Achsenabschnitt: Die Geraden liegen aufeinander.
- Verschiedene Steigungen: Die Geraden schneiden sich in einem Punkt.
