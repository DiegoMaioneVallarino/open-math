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

## v0.7 — Interactive Integration
Selector de explicaciones: Derivada / Integral. Arrastra los extremos amarillos y la tarjeta de subdivisiones horizontalmente; elige izquierda, centro o derecha. La escena usa f(x)=x²/2, intervalo ordenado y hasta 128 rectángulos. La integral exacta y el error se calculan independientemente. Cinco eventos y reproducción de seis segundos. La escena integral tiene su propio reloj y vista fija; la generalización del motor y la cámara quedan pendientes. Cambiar de explicación reinicia su estado.

## v0.8 — Representaciones vinculadas
Nueva escena Relaciones: función cuadrática y derivada con abscisa compartida, tangente y proyecciones. Arrastra cualquiera de los puntos o usa las flechas del teclado. Las escenas anteriores se conservan. La nueva escena usa cámara y coeficientes fijos; cambiar de escena reinicia su estado. No requiere dependencias adicionales.

## v0.9 — Parametric explanations
The linked and integral scenes share a typed function catalog with analytic derivatives and antiderivatives. Select quadratic, sine, cubic or exponential via visual cards. Switching preserves the current x or integration interval. Signed Riemann rectangles are supported. The original secant scene remains unchanged; arbitrary expression parsing and a serializable IR are future work.

## v0.10 — Biblioteca local
Catálogo estático de tres experiencias existentes, búsqueda sin distinción de acentos, categorías, miniaturas SVG y navegación de retorno. La biblioteca es la pantalla inicial; volver a ella desmonta la escena y reinicia su estado al abrirla nuevamente. No incluye almacenamiento de experimentos ni publicación colectiva.

## v0.11 — Algebraic Flowfeel
Fourth library lesson: linear equations, three presets, pointer drag to the right member, keyboard activation, undo and reset. Operations subtract the constant from both sides and divide both sides by the nonzero coefficient. Restricted to predefined linear equations; no arbitrary expression parser.

## v0.12 — Experimentos
Guardar variante captura los parámetros actuales de cualquiera de las cuatro escenas. Mis experimentos permite abrir, exportar, importar y eliminar variantes. JSON versionado y validado; almacenamiento local del navegador. Se recupera el estado matemático, no el reloj de reproducción ni los gestos activos. Las miniaturas son esquemáticas. 

## v0.13 — Scene IR
Open the declarative engine from the library. Three JSON scenes share one SVG renderer. Drag objects or edit JSON and validate before applying. The versioned IR supports points, sampled paths and labels; atomic operations support add/remove/translate/opacity. Observation reports coordinate bounds (not rendered glyph bounds). Legacy lessons remain independent. No general symbolic verification, dependency propagation, animation timeline or AI adapter yet.

## v0.14 — Geometric primitives
Scene IR v1 remains compatible with previous scenes. Adds segment, infinite line, circle, ellipse, arc, angle marker, cubic Bézier, polygon, region and nested groups. Angles are radians in mathematical coordinates. Group translation applies to descendants; opacity multiplies along ancestry. Groups reject cycles, missing members and multiple parents. Bounds are conservative (null for unbounded lines). Geometry atlas in Scene Lab. Intersections, projections and reactive constraints are not yet implemented. Test: compile src/ir/scene.ts and src/scenes/examples.ts with tsc --strict --target es2022 --module commonjs --outDir to a temporary directory outside the project, then run node scripts/test-geometry.cjs with that absolute directory as argument.

## v0.15 — Linear Algebra Lab
Open Álgebra lineal from the library. Drag the two basis endpoints, choose a preset or edit a 2×2 matrix; interpolate from identity and compose rotations. The selected declarative scene is transformed from its original state. Conics and arcs are sampled paths; points and labels retain screen glyph size. Rank is numerical, and interpolation may pass through singular matrices. No general n-dimensional or symbolic matrix engine yet. Fixed conflicting geometry definitions and incompatible example records inherited from v0.14.

Core tests: compile `tsc --strict --target es2022 --module commonjs --outDir /tmp/me015 src/ir/*.ts src/scenes/examples.ts` then run `node scripts/test-geometry.cjs /tmp/me015` and `node scripts/test-linear.cjs /tmp/me015`.

### v0.16 Symbolic Expression Lab
Árboles con IDs, evaluación real numérica, sustitución, simplificación local y selección de nodos con historial. No es un CAS general; no verifica equivalencias globales ni dominios simbólicos.

## v0.17 Graph & Relation Engine
Independent graph model with validated references, nonnegative weighted edges, directed/undirected traversal, BFS and Dijkstra, circular layout, draggable vertices and stepwise playback. Graphs are not yet embedded in the canonical scene IR; no graph editing or persistence in this lab yet.

## v0.18
Finite set operations, membership gestures, induced partitions, Cartesian products and finite function correspondences. Independent lab; no persistence or canonical scene integration yet.

## v0.19 — Spatial Mathematics
Independent numerical 3D mesh and camera engine; SVG projection, orbital pointer/keyboard controls, zoom, orthographic/perspective modes, cube, tetrahedron, sphere and saddle, vector projection onto a plane. SVG is a provisional dependency-free renderer; no depth buffer, clipping or Three.js integration yet.

## v0.20 — Parametric Mathematics
Declarative arithmetic/trigonometric expressions, bounded domains, curve and surface sampling, torus, Möbius strip, helix and Lissajous curve. Orbital SVG preview, parameter and resolution controls, progressive reveal. No arbitrary code evaluation. Presets only in UI; mesh seams are not welded, no GPU or formal topology verification.

## v0.21
Vector and scalar field laboratory: finite differences, RK4 trajectories, sampled contours and draggable seeds. Test: compile src/ir/fields.ts with tsc to a CommonJS directory and run scripts/test-fields.cjs with that directory.

## v0.22
ComplexLab: arithmetic, grid deformation, domain coloring, roots of unity and draggable probe. SVG; no formal conformality verification.

## v0.23
TopologyLab: triangulated rectangle quotients, Euler characteristic, boundary edges, orientation of known surface types, radial deformation and fixed-endpoint homotopy. SVG preview; no general topology solver.

## v0.24
Finite permutation groups, cyclic and dihedral generators, composition, inverse, cycles, Cayley tables, orbits and stabilizers. GroupLab uses discrete polygon actions; continuous animation and canonical scene integration remain pending. Core test: `tsc --strict --target es2020 --module commonjs --outDir /tmp/me024 src/ir/groups.ts` then `node scripts/test-groups.cjs /tmp/me024`.

## v0.25
Seeded probability engine, binomial/Galton, random walks, Monte Carlo pi, two-state Markov evolution and uniform sample means. Core tests: compile probability.ts to CommonJS and run scripts/test-probability.cjs with output directory. UI build not verified.

## v0.26
Logistic orbits, perturbation comparison, bifurcation diagram, Mandelbrot and Julia escape-time canvas, Sierpinski subdivision. Core tests: `tsc --strict --target es2022 --module commonjs --outDir /tmp/math026 src/ir/dynamics.ts` then `node scripts/test-dynamics.cjs /tmp/math026`.

## v0.27
Finite-set morphisms, typed composition, identities, exhaustive commutativity checks with counterexamples, modular square and Cartesian product projections. CategoryLab preserves existing navigation. Core test: compile src/ir/category.ts with strict TypeScript and run scripts/test-category.cjs with output directory. Full browser build not verified.

## v0.28
Dense multidimensional arrays, indexing, slicing, axis permutation, outer product and diagonal contraction. TensorLab supports orders 0–4. Core tests: `tsc --strict --target es2022 --module commonjs --outDir /tmp/me028 src/ir/tensor.ts` then `node scripts/test-tensor.cjs /tmp/me028`.

## v0.29
Shared expression model with stable identity, revisioned immutable edits and synchronized graph, AST and numeric table. Quadratic preset; not a general bidirectional adapter system. Test: compile src/ir/representation.ts with tsc --strict --target es2022 --module commonjs --outDir to a temporary directory, then run scripts/test-representation.cjs with the compiled module path.

## v0.30 — Explanation Composer
Declarative stages with duration, formula, caption and scene operations. Compiles validated snapshots using the canonical scene IR; deterministic seeking and playback. Example: geometric square of a sum. Transitions are discrete, not interpolated. Core test: `tsc --strict --target es2022 --module commonjs --outDir /tmp/math030 src/ir/explanation.ts` then `node scripts/test-explanation.cjs /tmp/math030/explanation.js`.

## v0.31
Constraints: normalized orthogonality, segment length, point distance, summed polygon/circle area, atomic guarded operations and interactive perpendicular vectors. Numerical checks, not formal proofs. Polygon area assumes simple polygons.

## v0.32
Deterministic rectangular layout, semantic roles, anchors, collision avoidance, unplaced diagnostics and bounds fitting helper. LayoutLab demonstrates responsive placement; fixed box dimensions, no text measurement or general scene integration yet.

## v0.33 — Manim compiler
Export canonical scenes and explanation stages to Python from the Manim lab. Install Manim Community and LaTeX separately, then run `manim -pql math_explanation.py MathExplanation`. Example: `scripts/example_manim.py`. Stages are discrete snapshots; no interpolation, camera fitting, or video rendering in browser. Infinite lines are exported as finite segments; group styling is not propagated. Python syntax checked, Manim rendering not tested.

## v0.33.1 — Mathematical Visual Atlas
25 parametric arithmetic entries, searchable cards, shared canonical scene renderer, integer parameter playback, reset, JSON and static Manim export. The atlas registry is extensible; gestures currently use sliders, not direct manipulation. No formal proof verification or full animated Manim export for atlas entries yet.

### v0.33.2 — Set theory
25 additional parametric scenes, combined catalog and area filter. Finite membership masks, set operations, De Morgan laws, power sets, Cartesian products, cardinality, finite prefixes of infinite bijections and Cantor diagonalization, partitions, quotient sets and divisibility order. Infinite examples are finite illustrations, not formal proofs. Shared renderer and exports retained.

## v0.33.3
25 escenas de lógica clásica, tablas de verdad, cuantificadores finitos e inferencias.

## v0.33.4
25 scenes for functions and relations: finite mappings, composition, inverses, fibers, relation properties and closures. Shared atlas now contains 100 entries. Finite examples only; no arbitrary relation editor or formal proof checker.

## v0.33.5
35 elementary algebra scenes: identities, equations, inequalities, polynomials and interpolation. Shared SVG renderer; sampled curves and discrete parameters.

## v0.33.6
50 escenas de álgebra lineal en R²: vectores, proyecciones, bases y retículas transformadas. SVD y espectral limitadas a matrices diagonales; no descomposición general.

## v0.33.7
35 finite group theory scenes: cyclic and dihedral groups, permutations, Cayley tables, actions, cyclic quotients and homomorphisms.

## v0.33.8
35 ring and field scenes; 255 total. Modular arithmetic, ideals, quotients, prime fields, F4, polynomial operations and quadratic extensions. Core checks: 17795 parameter combinations; test-rings.cjs checks finite arithmetic. No browser or Manim verification.

## v0.33.9
30 multilinear algebra scenes; finite tensors, duality, bilinear forms and exterior products.

### v0.33.10 — Euclidean Geometry
45 parametric scenes: triangle centers, circles, regular polygons, transformations and classical constructions. 330 atlas entries; 18,794 parameter combinations structurally validated. No browser or Manim verification.

## v0.33.11
30 analytic geometry scenes: coordinates, lines, conics and projected 3D surfaces.

## v0.33.12 — Geometría diferencial
45 escenas: curvas, Frenet, superficies, geometría esférica y formas diferenciales. Proyección fija, ejemplos específicos, no solver general.

## v0.33.13 — Geometría no euclidiana
30 escenas nuevas (435 acumuladas): disco de Poincaré, geodésicas, distancia, isometrías de Möbius, modelos de Klein y semiplano, esfera y geometría proyectiva introductoria. Abanico casi ideal, no teselación global. Proyecciones fijas y ejemplos acotados; no motor general de geometría proyectiva. Validación: 19619 combinaciones y 603 comprobaciones numéricas. Build React y navegador no verificados.

## v0.33.14 — Geometría algebraica
30 escenas (465 acumuladas): ceros polinómicos, singularidades, parametrización, cúbicas, suma elíptica, cartas proyectivas, superficies y puntos sobre cuerpos finitos. Contornos aproximados por marching squares; los ceros aislados y factores repetidos requieren tratamiento específico. Proyección fija, no CAS ni solver general. 19769 combinaciones estructuralmente validadas.

### v0.33.15 — Cálculo diferencial
40 escenas de límites, continuidad, derivación, reglas, teoremas, Taylor, optimización y métodos numéricos. Ejemplos acotados; no constituye un demostrador formal.

## v0.33.16 — Cálculo integral
40 escenas nuevas, 545 acumuladas. Cuadratura, acumulación, técnicas, integrales impropias, volúmenes y aplicaciones. Proyecciones 2D y funciones predefinidas. Pruebas: scripts/test-integral.cjs y scripts/test-atlas.cjs sobre núcleo compilado.

### v0.33.17 — Cálculo multivariable y vectorial
45 escenas nuevas: derivadas parciales, gradientes, Hessianos, integración múltiple, cambios de coordenadas, campos, flujo y circulación, Green, Gauss plano y Stokes. Ejemplos predefinidos con proyección fija; no demostraciones formales ni integración sobre dominios arbitrarios.

### v0.33.18 — Real Analysis
40 new entries (630 total): finite sequence and series samples, convergence of functions, order, compactness and continuity. These are illustrative finite examples, not formal proofs. Shared generators use discrete stages and fixed axes.

## v0.33.19
45 escenas de análisis complejo: mapas, holomorfía, contornos, residuos, series y ramificación. Ejemplos numéricos, no pruebas formales.

### v0.33.20 — Measure Theory
30 scenes: interval measures, Cantor construction, finite measurable spaces, simple functions, convergence and product measures. Finite examples and numerical illustrations, not formal proofs.

### v0.33.21 — Functional Analysis
30 scenes: norms, Banach and Hilbert examples, projections, finite-dimensional operators, duality, spectra and compact diagonal truncations. Finite illustrations, not formal proofs.

## v0.33.22 — Harmonic Analysis
35 parametric scenes: Fourier series, DFT and inverse, convolution, kernels and wavelets. Finite examples and normalized plots; no general symbolic transform. Atlas: 770 entries.

### v0.33.23 — General Topology
35 new scenes; finite topology validation, interior, closure, continuity and geometric examples. Finite illustrations are not general proofs.

### v0.33.24 — Algebraic topology
40 atlas entries; finite simplicial closure, boundary matrices over F2, binary rank, Betti numbers and Euler characteristic. Homotopies and covering maps are predefined illustrations. The torus and sphere meshes are schematic projections, not embedded surface renderings.

### v0.33.25 — Knot theory and geometric topology
30 entries: parametric knots and torus links, braid permutations and closures, surface meshes and Euler characteristic illustrations. Projected curves do not certify knot equivalence or crossing data. Surface genus illustrations are schematic. 

## v0.33.26 — Combinatorics
40 parametric scenes: counting, combinations, Pascal, lattice paths, Dyck paths, Ferrers diagrams, pigeonhole, inclusion-exclusion and generating functions. Finite examples; no general symbolic enumerator.

## v0.33.27 — Graph Theory
45 scenes: graph families, adjacency and incidence, BFS, connectivity, Euler trails, greedy coloring, spanning trees, planar examples, and max flow/min cut. Finite presets; no general planarity or Hamiltonicity solver.

## v0.33.28 — Elementary number theory
35 finite preset scenes, prime sieve, factorization, Euclidean algorithm, modular arithmetic, lattice equations and Pythagorean triples. No general symbolic Diophantine solver. Ulam spiral uses a fixed 81-point extent.

## v0.33.29 — Analytic and algebraic number theory
35 additional atlas entries (1030 total). Finite zeta sums only for Re(s)>1, Euler products, prime counting, arithmetic functions, Gaussian integers, quadratic embeddings and elliptic curves over prime fields. No analytic continuation or general algebraic number theory solver.

### v0.33.30 — Probability Theory
40 probability scenes: discrete and continuous distributions, moments, events and seeded simulations. Density plots are clipped; event examples share a fixed conditional model. No general symbolic probability solver.

### v0.33.31 — Mathematical Statistics
35 additional scenes: descriptive statistics, regression, estimation, bootstrap and inference. Fixed seeded examples; no general data import or statistical test framework.

## v0.33.32 — Stochastic processes
35 scenes; Brownian paths, geometric Brownian motion, Poisson arrivals, Markov chains, martingales and OU Euler approximation. Fixed examples; no general SDE solver.

### v0.33.33 — Ordinary differential equations
40 entries: 10 scalar solutions, 10 slope fields, 10 system trajectories and 10 numerical method examples. Reusable Euler, midpoint and RK4 integrators. Fixed examples, discrete parameters, no adaptive solver or formal verification. Phase field arrows represent unscaled coordinates; trajectories may be normalized independently. Nonautonomous fields show t=0 arrows. Numerical convergence examples vary step count rather than estimating convergence order.

## v0.33.34 — Partial Differential Equations
40 scenes: 22 spatial profiles, 13 scalar fields and 5 finite difference experiments. Heat, wave and periodic upwind solvers. Heat modes use diffusivity 1/pi²; Gaussian uses diffusivity 1. Core strict compilation, 26561 parameter combinations, 182 PDE checks. Full browser build not tested.

### v0.33.35
40 finite numerical experiments in dynamical systems and chaos: logistic and tent maps, cobwebs, bifurcations, finite Lyapunov estimates, Lorenz, Rössler, Hénon and circle rotations. Fixed-step RK4, schematic projections; no rigorous chaos classification.

## v0.33.36
35 optimization examples: objectives, algorithms, constraints and multiobjective search.

### v0.33.37 — Numerical analysis
35 finite numerical experiments: roots, interpolation, quadrature, differences, linear systems and precision.

### v0.33.38 — Category theory
45 entries: finite maps, schematic categorical diagrams, modular equalizers, pullbacks, coequalizers and compositions. Abstract diagrams are illustrative, not universal-property proofs; their size parameter is unused. Existing UI unchanged.

### v0.33.39 — Homological algebra
30 finite-dimensional F2 examples: chain complexes, ranks, exactness, homology and dual complexes. Shared matrix and adapted-basis renderings; no general derived functors or integer torsion. Existing UI unchanged.

### v0.33.40 — Lie groups and Lie algebras
35 entries: SO(2), SO(3), affine and matrix subgroups, so(3) brackets, exponential maps and a unit-quaternion circle slice. Fixed examples, projected geometry, not a general Lie algebra solver. SU(2) is represented only by a one-dimensional slice, not its full S³ geometry.

## v0.33.41
30 finite type theory scenes: finite cardinalities, dependent families, functions, propositions and constructors. Illustrative models, not a dependent type checker or proof kernel.

## v0.33.42 — Representation theory
45 finite examples across cyclic rotations, dihedral reflections, complex characters and regular permutation representations. Five shared visual templates with varying group orders. Approved atlas target: 2800 entries, including multiplicative structures v0.33.66–73.

## v0.33.43
40 parameterized Lie representation entries: circle weights, opposite weights, unipotent and split diagonal flows, exponential rotations. Five templates, eight variants each. No general representation decomposition or adjoint representation engine.

### v0.33.44
40 finite associative algebra and module entries: matrix multiplication over F2, principal ideals, quotient modules, annihilators and cyclic group algebra convolution. Five shared templates; matrix examples reuse the same 2x2 algebra. No general module solver.

## v0.33.45
35 Clifford and Hopf examples (five parameterized families). Euclidean blade multiplication and cyclic group algebra structure maps. No general Hopf algebra solver.

### v0.33.46
40 finite Set scenes: products, coproducts, pullbacks, equalizers and Yoneda evaluation. Illustrative examples, not a general category or natural transformation checker.

### v0.33.47
45 finite examples of currying, evaluation, list monads and environment comonads. Five parameterized templates; no general categorical proof engine.

## v0.33.48
45 parameterized entries: tensor vectors, symmetry, parallel composition, dual bases and metric enrichment. Finite illustrative models, not a general coherence checker.

### v0.33.49 — Operads & PROPs
35 parameterized scenes: arity, insertion, cyclic permutations, copying and parallel maps. Concrete finite models, not a general operad or PROP verifier.

## v0.33.50
45 finite-chain 2-category scenes: pointwise order, vertical/horizontal composition, identities and interchange. Five parameterized families. No general higher-category engine.

### v0.33.51
40 parameterized applied category examples: Petri transfers, series and parallel resistors, relational joins, affine process composition. Concrete models, not a general categorical engine.

## v0.33.52
45 parameterized advanced homology scenes: finite chain complexes, exactness, free cyclic resolutions, Tor and Ext over Z. No general derived functor engine.

## v0.33.53
50 parameterized homotopy scenes: paths, winding, disk contraction, annulus retraction and circle loops. Finite numerical examples, not a general homotopy solver.

## v0.33.54
40 derived-category entries: split complexes over F2, acyclic stabilization, cones of maps with zero differentials, shifts and schematic cone triangles. No general localization engine.

### v0.33.55 — Spectral sequences
35 parameterized entries using split filtered complexes over F2. Independent differential pairs disappear after their filtration-drop page; one permanent generator remains. Not a general spectral sequence calculator.

### v0.33.56 — Homotopical algebra
40 parameterized finite-set examples of the model structure with all maps weak equivalences, injections cofibrations and surjections fibrations. Explicit coproduct factorization and diagonal lifting. Not a general model-category engine.

### v0.33.57 — Sheaf theory
45 parameterized entries: discrete integer-valued function sheaf, restrictions, overlap compatibility, unique gluing, germs and stalks. Finite discrete examples only, not a general sheaf engine.

### v0.33.58 — Algebraic schemes
45 parameterized entries: finite cyclic spectra, principal opens, localizations, nilradicals and a finite window of Spec Z. No general scheme engine.

### v0.33.59 — Topos theory
40 parameterized entries: Set classifier, finite chain opens, Heyting implication, excluded middle and restriction. No general topos engine.

## v0.33.60 — Derived algebraic geometry
35 entries in five families using R=k[x], A=R/(x^m), B=R/(x^n). Computes the two-term tensor of a free resolution and its homology dimensions. No general derived scheme engine.

### v0.33.61
35 finite noncommutative geometry entries: ordered shears, commutators, clock/shift phases, finite torus relation and cycle Laplacian spectra. Five shared templates; no general spectral triple engine.

## v0.33.61
35 parameterized noncommutative geometry entries: shears, commutators, matrix units, rational clock-shift phases and two-point spectral distance. Finite introductory models, not a general spectral triple engine.

## v0.33.62
30 introductory motives entries: projective Tate decompositions, Betti realization, finite field counts, Kunneth products and weight shifts. Examples only, not a general motive engine. Target expanded to 3333 entries.

### v0.33.63 — Model theory
45 finite relational examples in five families: relations, axiom satisfaction, quantifier witnesses, homomorphisms and induced substructures. No general first-order parser or infinite-model decision procedure. Atlas: 2365 entries.

## v0.33.64 — Proof theory
45 parameterized scenes; typed implicational/conjunction proof terms, staged diagrams and projection reduction example. No general proof search or cut elimination engine.

## v0.33.65 — Homotopy Type Theory
50 introductory parameterized scenes: identity paths, composition, inverse cancellation, finite equivalence transport, planar path homotopies. These are illustrative models, not a HoTT kernel or a proof of univalence. Roadmap target: 4983 entries, including 33 approved reasoning modules (1650 entries); Lean import, interactive discovery, strategy encyclopedia, proof comparison and Syntaxtral laboratory are planned.

### v0.33.66 — Multiplication tables
40 parameterized entries in five families: ordinary products, modular residues, row periods, zero products and residue frequencies. Finite exact integer arithmetic; no general pattern mining yet.

## v0.33.67 — Modular multiplicative groups
45 parameterized entries: units, inverses, cyclic subgroups, cosets and Cayley tables. Finite examples only.

### v0.33.68 — Primitive Roots & Multiplicative Orders
40 parameterized scenes in five families: power cycles, orders, generators, discrete logs and exponent-indexed subgroup tables. Finite enumeration, not an efficient general discrete logarithm solver.

## v0.33.69 — Chinese Remainder Decomposition
35 parameterized entries across seven families. Exact finite CRT reconstruction, coordinate multiplication, idempotents and unit groups. Large table view shows selected row only. No general factorization engine.

### v0.33.70 — Arithmetic Semigroups & Monoids
40 parameterized scenes: finite multiplication tables, functional graphs, principal ideals, nilpotency, and immediate preimages. No general semigroup classifier.

### v0.33.71
45 quadratic residue and reciprocity scenes; exact finite prime-field computations. Nine families, five prime variants each. No formal proof checker.

## v0.33.72 — Dirichlet Characters
45 parameterized scenes over prime moduli 5, 7, 11, 13, 17. Complex characters, orthogonality, DFT and inverse DFT, Gauss sums. Floating-point complex arithmetic; not a formal proof or general composite-modulus character engine. Expanded atlas target: 5276 scenes / 126 versions.

## v0.33.73
50 pattern mining scenes; finite fingerprints, collision energy, row equivalence, orders, idempotents and modulus comparison. Evidence is finite, not formal proof. Roadmap target 5276 scenes / 126 versions.

## v0.33.74 — P-adic arithmetic
40 finite scenes, five primes, eight families. Integer valuations, distances, truncated digits, residue trees and convergence. No arbitrary p-adic field arithmetic.

## v0.33.75
35 finite field extension scenes over quadratic extensions; finite models only.

## v0.33.76
35 higher power residue scenes: power maps, images, kernels, fibers, cosets, exponent comparisons and membership. Coset colors repeat for more than five cosets.

## v0.33.77
40 exponential sum scenes: linear, quadratic, partial, cubic, Jacobi, Ramanujan, Kloosterman and magnitude comparisons. Finite numerical models, floating point tolerance. No formal proofs.

### v0.33.78 — Arithmetic functions
40 parameterized scenes: Euler, Möbius, Liouville, divisor counts, von Mangoldt, convolution, inversion and prime-power factorization. Positive integer inputs only; finite visual examples, not formal proofs.

### v0.33.79
35 sum-product scenes: five set families, seven views, ordered pair frequencies, energies and expansion. Finite positive integer examples, no general sum-product theorem prover.

## v0.33.80 — Arithmetic Graphs & Spectral Structures
35 parameterized entries: additive and multiplicative Cayley graphs, Paley graphs, divisibility, zero divisors, adjacency matrices and analytic circulant spectra. Finite examples only.

## v0.33.81 — Multiplication Table Problem & Arithmetic Statistics
33 parameterized entries: product tables, multiplicity histograms, density, collisions, missing products, growth and rectangular tables. Exact finite counts; no asymptotic estimator.

### v0.33.82 — Complex Geometry
40 parametrized scenes in eight families. Complex arithmetic, polar coordinates, conjugation, powers and roots. Existing interface unchanged.

### v0.33.83
45 complex function scenes: sampled grids, inversion, exponential, polynomial maps, Möbius maps, generalized circles, fixed points, composition and cross ratio. Finite viewport sampling omits poles and large jumps; no symbolic sphere model.

### v0.33.84 — Holomorphy
40 parametrized scenes: directional quotients, Cauchy–Riemann residuals, local Jacobians, conformality, branching and harmonic conjugates. Polynomial examples and antiholomorphic perturbations; sampled geometry, not symbolic verification.

## v0.33.85
45 complex integration scenes: contour quadrature, winding, residues, Laurent coefficient diagrams and isolated singularities. Numerical finite examples, not symbolic verification.

### v0.33.86 — Riemann surfaces
50 parameterized scenes: root branches, finite-window logarithm and lifted-angle sheet projections, cuts, branch points, gluing, covering permutations, path lifting and continuation. These are schematic finite visual models, not a general Riemann surface engine. Catalog: 3313 entries.

## v0.33.87
40 elliptic-function scenes: lattices, quotient, torus projection, truncated Weierstrass sums and modular translations. Finite approximations, not exact elliptic arithmetic.

### v0.33.88 — Complex Dynamics
45 parameterized scenes: quadratic orbits, Julia/Mandelbrot finite escape tests, Newton basins, fixed points, period-two orbit, critical orbits and real parameter bifurcation slice. Fractal grids use 29×29 cells; finite iteration is not proof of membership. Existing UI unchanged.

## v0.33.89
50 parametric entries: finite Dirichlet sums, Euler products, eta continuation, positive-real gamma, stored zero samples and symmetry. Numerical illustrations only; no zero certification or general analytic continuation.

### v0.33.90 Gaussian integers
45 finite parametric scenes; Gaussian norm, multiplication, associates, divisibility, prime classification, rational prime splitting, Euclidean division and gcd. Fixed viewport and schematic representations; no general factorization engine.

## v0.33.91
45 complex algebraic geometry scenes: real slices, projective charts, discriminants, singularities, tangent lines, local intersection orders and rational parametrizations. No general complex variety solver.

## v0.33.92
45 Hermitian and Kähler geometry scenes; explicit flat models and local Fubini–Study metric glyphs. No general manifold solver.

## v0.33.93
43 Several Complex Variables entries; 3626 total. Explicit real slices, Hartogs figure, polynomial examples and positive Levi forms. No general SCV solver.

## v0.33.94 — Prime Distribution Geometry
50 parameterized scenes; finite sieve, gaps, residue counts, Ulam spiral and numerical integral from 2. No asymptotic certification.

## v0.33.95
50 Riemann arithmetic scenes; finite Dirichlet sums at Re(s)=2. Run test-riemann-arithmetic.cjs after compiling atlas.

## v0.33.96
50 Prime Number Theorem entries; finite Chebyshev sums, partial summation, real zeta pole approximation and proof dependency diagrams. No formal proof or certified numerical bounds.

## v0.33.97
50 Chebyshev and von Mangoldt scenes, including finite explicit-formula reconstructions with up to 20 approximate known zero pairs. Not certified numerical evidence or a proof of RH.

## v0.33.98
50 Dirichlet series and Euler product entries. Finite approximations, not certified analytic continuation or nonvanishing proofs.

## v0.33.99
50 sieve scenes: inclusion-exclusion, wheels, residue constraints, finite density, Legendre phi, prime pairs and Mertens products. Finite models, not a proof of sieve bounds or RH.

## v0.33.100 — Analytic Continuation
50 entries: Taylor disks, eta, regularized zeta sums and schematic meromorphic structure. Finite approximations, not certified.
