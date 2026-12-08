---
title: Quadratische Gleichungen mit der abc-Formel lösen
toc: true
---

# Quadratische Gleichungen mit der abc-Formel lösen

Bei einer quadratischen Gleichung stehen x² und x in derselben Gleichung. Durch Umformen bekommst du x nicht allein. Deshalb brauchen wir die abc-Formel.

```js
import * as Inputs from "npm:@observablehq/inputs";
```

```js
const dFmt = (zahl) => String(Math.round(zahl * 1000) / 1000).replace(".", ",");
const dSign = (zahl) => zahl < 0 ? "−" : "+";
const dD = db * db - 4 * da * dc;
const dRoot = dD >= 0 ? Math.sqrt(dD) : null;
const dX1 = da !== 0 && dRoot !== null ? (-db + dRoot) / (2 * da) : null;
const dX2 = da !== 0 && dRoot !== null ? (-db - dRoot) / (2 * da) : null;
const dAnzahl = da === 0 ? "keine quadratische Gleichung" : dD > 0 ? "zwei Lösungen" : dD === 0 ? "eine Lösung" : "keine Lösung";
const dTerm = (wert, variable) => {
	if (wert === 0) return "";
	const zahl = Math.abs(wert) === 1 ? "" : `${dFmt(Math.abs(wert))} · `;
	return `${wert < 0 ? "−" : "+"}${zahl}${variable}`;
};
const dGleichung = [dTerm(da, "x²"), dTerm(db, "x"), dTerm(dc, "")].filter(Boolean).join(" ").replace(/^\+/, "");
```

Wir rechnen mit dieser Gleichung:

**${dGleichung} = 0**

So ist die Gleichung kurz geschrieben. Ausgeschrieben sieht sie so aus:

**${dFmt(da)} · x² ${dSign(db)} ${dFmt(Math.abs(db))} · x ${dSign(dc)} ${dFmt(Math.abs(dc))} = 0**

Jetzt vergleichen wir diese ausgeschriebene Gleichung mit:

**a · x² + b · x + c = 0**

Eine **1** schreibt man oft nicht hin. Bei **x²** steht also eigentlich **1 · x²**.

Fehlt ein Teil, ist sein Koeffizient **0**. Bei **x² + 5 = 0** ist zum Beispiel **b = 0**.

## 1. Die Koeffizienten ablesen

Dann liest du die Koeffizienten ab:

- **a = ${dFmt(da)}**
- **b = ${dFmt(db)}**
- **c = ${dFmt(dc)}**

## 2. Die Diskriminante berechnen

Die Formel lautet **D = b² − 4 · a · c**.

Einsetzen und ausrechnen:

**D = (${dFmt(db)})² − 4 · ${dFmt(da)} · (${dFmt(dc)}) = ${dFmt(db * db)} ${dSign(-4 * da * dc)} ${dFmt(Math.abs(4 * da * dc))} = ${dFmt(dD)}**

## 3. Die Anzahl der Lösungen

- **D > 0**: zwei Lösungen
- **D = 0**: eine Lösung
- **D < 0**: keine Lösung

Für unser Beispiel ist **D = ${dFmt(dD)}**. Deshalb gibt es **${dAnzahl}**.

## 4. Die erste Lösung berechnen

${dD < 0 ? "D < 0: Es gibt keine Lösungen. Deshalb muss hier keine Lösung berechnet werden." : ""}

${dD >= 0 ? html`<math display="block"><msub><mi>x</mi><mn>1</mn></msub><mo>=</mo><mfrac><mrow><mo>−</mo><mi>b</mi><mo>+</mo><msqrt><mi>D</mi></msqrt></mrow><mrow><mn>2</mn><mo>·</mo><mi>a</mi></mrow></mfrac></math>` : ""}

${dD >= 0 ? html`<math display="block"><msub><mi>x</mi><mn>1</mn></msub><mo>=</mo><mfrac><mrow><mo>−</mo><mo>(</mo><mn>${dFmt(db)}</mn><mo>)</mo><mo>+</mo><msqrt><mn>${dFmt(dD)}</mn></msqrt></mrow><mrow><mn>2</mn><mo>·</mo><mn>${dFmt(da)}</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>${dFmt(-db)}</mn><mo>+</mo><mn>${dFmt(dRoot)}</mn></mrow><mn>${dFmt(2 * da)}</mn></mfrac><mo>=</mo><mn>${dX1 === null ? "-" : dFmt(dX1)}</mn></math>` : ""}

## 5. Die zweite Lösung berechnen

${dD < 0 ? "D < 0: Es gibt keine Lösungen. Deshalb muss hier keine Lösung berechnet werden." : dD === 0 ? "D = 0: Die erste Lösung reicht. Die zweite Rechnung kann entfallen, weil sie dasselbe Ergebnis liefert." : ""}

${dD > 0 ? html`<math display="block"><msub><mi>x</mi><mn>2</mn></msub><mo>=</mo><mfrac><mrow><mo>−</mo><mi>b</mi><mo>−</mo><msqrt><mi>D</mi></msqrt></mrow><mrow><mn>2</mn><mo>·</mo><mi>a</mi></mrow></mfrac></math>` : ""}

${dD > 0 ? html`<math display="block"><msub><mi>x</mi><mn>2</mn></msub><mo>=</mo><mfrac><mrow><mo>−</mo><mo>(</mo><mn>${dFmt(db)}</mn><mo>)</mo><mo>−</mo><msqrt><mn>${dFmt(dD)}</mn></msqrt></mrow><mrow><mn>2</mn><mo>·</mo><mn>${dFmt(da)}</mn></mrow></mfrac><mo>=</mo><mfrac><mrow><mn>${dFmt(-db)}</mn><mo>−</mo><mn>${dFmt(dRoot)}</mn></mrow><mn>${dFmt(2 * da)}</mn></mfrac><mo>=</mo><mn>${dX2 === null ? "-" : dFmt(dX2)}</mn></math>` : ""}

${dD < 0 ? "" : dD === 0 ? `Die eine Lösung ist x₁ = ${dX1 === null ? "-" : dFmt(dX1)}.` : `Die Lösungen sind x₁ = ${dX1 === null ? "-" : dFmt(dX1)} und x₂ = ${dX2 === null ? "-" : dFmt(dX2)}.`}

## Das Beispiel verändern

Ändere die drei Koeffizienten mit den Reglern. Der Text oben, D, die Anzahl der Lösungen und die Rechnungen ändern sich mit.

```js
const da = view(Inputs.range([-3, 3], {value: 1, step: 1, label: "a – vor x²"}));
```

```js
const db = view(Inputs.range([-6, 6], {value: -2, step: 1, label: "b – vor x"}));
```

```js
const dc = view(Inputs.range([-6, 6], {value: -3, step: 1, label: "c – ohne x"}));
```

## Zusatz

Vor dem Einsetzen muss alles auf einer Seite stehen. Stelle die Gleichung zuerst so um:

**a · x² + b · x + c = 0**

Beispiel:

**x² + 4 = 2 · x + 7**  &nbsp; | − 2 · x − 7  
**x² − 2 · x + 4 − 7 = 0**  
**x² − 2 · x − 3 = 0**

**Achtung:** Die abc-Formel funktioniert nur für **a ≠ 0**. Bei **a = 0** ist die Gleichung nicht quadratisch.
