---
title: "Start: Punkte im Koordinatensystem"
toc: true
---

# Punkte im Koordinatensystem

(2 | 1) ist ein Punkt im Koordinatensystem.

Die **erste Zahl** sagt, wie weit du vom Ursprung (0 | 0) nach rechts oder links gehst.
Die **zweite Zahl** sagt, wie weit du nach oben oder unten gehst.

## Die Zeichnung

Bei (2 | 1) gehst du vom Ursprung aus 2 nach rechts und 1 nach oben.

```js
import * as Inputs from "npm:@observablehq/inputs";
import {koordinatensystem} from "./koordinatensystem.js";
```

```js
display(koordinatensystem(Plot, {
  width,
  x: {domain: [-6, 6]},
  y: {domain: [-6, 6]},
  marks: [
    Plot.dot([{x: 2, y: 1}], {x: "x", y: "y", r: 8, fill: "#2563eb"}),
    Plot.text([{x: 2, y: 1, text: "(2 | 1)"}], {x: "x", y: "y", text: "text", dy: -18, fontSize: 16, fontWeight: "bold"})
  ]
}))
```

## x und y

Die vordere Zahl ist der **x-Wert** des Punkts.

- Ein positiver x-Wert geht nach rechts.
- Ein negativer x-Wert geht nach links.

Die hintere Zahl ist der **y-Wert** des Punkts.

- Ein positiver y-Wert geht nach oben.
- Ein negativer y-Wert geht nach unten.

## Den Punkt verändern

Verändere die beiden Werte. Der Punkt in der Zeichnung ändert sich mit.

```js
const px_start = view(Inputs.range([-5, 5], {value: 2, step: 0.5, label: "x"}));
```

```js
const py_start = view(Inputs.range([-5, 5], {value: 1, step: 0.5, label: "y"}));
```

```js
display(koordinatensystem(Plot, {
  width,
  x: {domain: [-6, 6]},
  y: {domain: [-6, 6]},
  marks: [
    Plot.dot([{x: px_start, y: py_start}], {x: "x", y: "y", r: 8, fill: "#2563eb"}),
    Plot.text([{x: px_start, y: py_start, text: `(${String(px_start).replace(".", ",")} | ${String(py_start).replace(".", ",")})`}], {x: "x", y: "y", text: "text", dy: -18, fontSize: 16, fontWeight: "bold"})
  ]
}))
```

Der Punkt heißt **(${String(px_start).replace(".", ",")} | ${String(py_start).replace(".", ",")})**.

## Drei Fragen

```js
const start_q1 = view(Inputs.radio(["2 nach rechts", "2 nach oben", "1 nach rechts"], {label: html`Was bedeutet die <strong>erste</strong> Zahl bei (2 | 1)?`}));
```

${start_q1 === "2 nach rechts" ? "Richtig. Die erste Zahl ist x." : start_q1 ? "Die erste Zahl ist x. Bei (2 | 1) gehst du 2 nach rechts." : "Wähle eine Antwort."}

```js
const start_q2 = view(Inputs.radio(["1 nach oben", "1 nach rechts", "2 nach oben"], {label: html`Was bedeutet die <strong>zweite</strong> Zahl bei (2 | 1)?`}));
```

${start_q2 === "1 nach oben" ? "Richtig. Die zweite Zahl ist y." : start_q2 ? "Die zweite Zahl ist y. Bei (2 | 1) gehst du 1 nach oben." : "Wähle eine Antwort."}

```js
const start_q3 = view(Inputs.radio(["2 nach rechts und 1 nach oben", "1 nach rechts und 2 nach oben", "2 nach oben und 1 nach links"], {label: html`Was bedeuten <strong>beide</strong> Zahlen bei (2 | 1)?`}));
```

${start_q3 === "2 nach rechts und 1 nach oben" ? "Richtig. Zusammen ergeben die Zahlen den Punkt (2 | 1)." : start_q3 ? "Die erste Zahl zeigt x, die zweite zeigt y." : "Wähle eine Antwort."}

Auch Kommazahlen sind möglich. Bei (2,5 | 1,5) liegt der Punkt zwischen den Linien.

Weiter geht es mit [Geradengleichungen](./geradengleichungen).
