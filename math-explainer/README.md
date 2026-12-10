# Math Explainer v0.3

Run `npm install`, `npm run dev`, `npm run build`.

- Drag purple vertex V to change h and k atomically.
- Drag blue diamond vertically to change a, including zero and negative values.
- P and Q retain their x coordinates during deformation. Secant and tangent update live.
- Keyboard: arrows on focused handles. Wheel/pinch zoom; background drag pans.
- a=0 is a constant function; V then denotes the translation anchor rather than a unique vertex.
- No AI or Manim backend yet.

## v0.4 — Flowfeel
Magnetismo de P/Q a raíces reales, vértice, eje y y coincidencia. Captura a 12 px, liberación a 22 px; Alt desactiva el ajuste. Se conserva el offset de agarre para evitar saltos. Halo activo, indicadores contextuales y feedback al alcanzar límites de P/Q o a. Los límites son del explorador, no del dominio matemático.

## v0.5 — Animation engine
Independent six-second timeline with deterministic sampling of the scene parameter q, play/pause, seek and replay. Direct object manipulation detaches playback and preserves the current mathematical state. Camera navigation does not interrupt playback. Secant and increment visibility are sampled from the timeline. No Manim or AI backend yet.

## v0.6 — Semantic Events
Five semantic events with stable IDs, timestamps, pedagogical intent and visual navigation. Selecting a chapter pauses playback and samples the same timeline. Direct manipulation detaches playback as before. Event definitions are local and specialized to the quadratic explanation.
