Row primitive with the 96px hex-offset gutter — wrap every full-width band of a page in one.
```jsx
<GutterRow offset="00000090" hover>…</GutterRow>
<GutterRow offset={['00000010','00000020']} gutterLineHeight={2.2}>…</GutterRow>
```
- `hover` → blue highlighter fill + white text. `dim` → whole row in --text-dim.
- `children` may be a function `(hovered) => …` so inner colors can react.