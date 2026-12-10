# Math Explainer v0.1
Node.js 20+ recommended. Run npm install, npm run dev. Build: npm run build.
Drag yellow P along the parabola; drag cyan diamond vertically to change a. Pan background; wheel or pinch zoom. Arrow keys on focused handles are supported. Reset restores scene and camera.
This is a local interaction prototype, not an AI or Manim integration. Scene parameters and operations are separated from rendering. No public database yet.

## v0.2
P y Q controlan una secante y sus incrementos. Tangente hace coincidir ambos puntos; se muestra la derivada, no un cociente 0/0. El rombo azul conserva el control de curvatura. El grafo de dependencias y su resolución viven en core/dependencies.ts. No incluye IA ni Manim todavía.
