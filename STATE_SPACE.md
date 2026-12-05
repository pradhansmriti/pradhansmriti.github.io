# State Space — design exploration

Living working document for discussions across ChatGPT, Work, and Codex. Update decisions and open questions as the exploration evolves. Last updated: 2026-11-27.

## Intent and boundaries

Create a personal website that expresses an intellectual world as a living, connected system while remaining immediately useful to someone seeking projects, experience, or contact information. Explore and Index are two views of the same content, not two separate sites. This phase is local design exploration; no changes to the production website or deployment are intended.

## What exists today

- Hugo site using the `hugo-xmin` theme, `hugo.yaml` configuration, Markdown content, custom templates in `layouts/`, and custom styling in `static/css/custom.css`. GitHub Actions builds with Hugo Extended 0.128.0 and deploys `public/` to GitHub Pages on pushes to `main`.
- Content includes a home page, About, five project pages, Experience, writing, outreach, and a standalone research log. Project front matter has titles, descriptions, tags, weights and optional links or images; richer scientific questions and methods often live in the page body. A molecular simulation demo is separately maintained under `static/demos/`.
- The current visual identity is black, pale pink (`#ffc7ec`), off-white and muted text, with a complex-systems background image, serif display headings, sans-serif body text, and monospace navigation. Existing project pages provide substantive detail and links worth preserving.
- No root package manifest was found; the production pipeline uses Hugo and Dart Sass. The header loads Font Awesome from a CDN. `.gitmodules` lists legacy theme paths; the configured theme is `hugo-xmin`.
- Navigation is conventional and recruiter-friendly. The opportunity is to add meaningful pathways through questions, methods and projects without obscuring that direct access.

## Current experiment

`state-space-prototypes/` is an isolated, dependency-free browser lab outside Hugo input directories. It presents three visual sketches and an Index view using one small JavaScript dataset. It is a discussion tool, not a production content migration or a finished site. Open its `index.html` or follow its README. Project links point to existing public pages.

### Directions to compare

1. **Emergent particle landscape.** Ideas appear as luminous points in a loose field. Hypothesis: clusters and proximity can make the whole feel alive and invite serendipity. Explore restrained motion, local attraction and focus without implying that decorative proximity is scientific evidence. Risk: discoverability and visual noise.
2. **Continuous energy landscape.** Contours and wells suggest paths, basins and transitions between questions. Hypothesis: a continuous field can express scale and scientific intuition with a quieter visual language. The current contours are illustrative, not computed energies. Risk: scientific metaphor could imply quantitative meaning that is not present.
3. **Interconnected intellectual atlas.** Explicit links connect questions, methods and projects. Hypothesis: relationships become understandable and navigable at a glance. Risk: a dense graph can become a conventional node diagram or overwhelm smaller screens.

The first sketches intentionally keep the interaction consistent: select an item, read its description, follow a named connection, or switch to Index. Direction changes preserve the selection. The prototype is static and avoids animation for now; motion is an experiment to evaluate, not a requirement.

## Proposed shared content model

Keep the existing Hugo Markdown as the source of truth. Investigate adding stable IDs and structured metadata for **projects, questions, methods, writing and interests**, plus typed relationships with short human-readable reasons and links to existing canonical pages. Derive both views from that one model at build time. Avoid inferring relationships solely from visual distance or tag overlap. The prototype's hand-authored sample is only a test of this idea, not a second production source of truth. Confirm taxonomy, ownership and migration strategy before implementation.

Multiscale exploration should move from a broad theme to related questions and methods, then to project detail. The sample demonstrates linked categories but does not yet implement zoom, nested scales, full-site content, search, or a production-ready Index.

## Evaluation plan

- Compare each direction at overview and focused scales: Does it suggest a coherent scientific world? Can a first-time visitor identify what is selectable and explain a connection?
- Test representative tasks: find a project and its code; understand how viral assembly relates to modeling; find experience and contact quickly; move between Explore and Index without losing context.
- Check desktop and narrow screens, keyboard-only navigation, screen-reader labels and focus, contrast, reduced motion, and performance on modest devices. Offer a useful non-animated, non-graph route to the same information.
- Discuss what each metaphor communicates accurately, where it misleads, and whether a hybrid improves clarity. Refine visual hierarchy, typography, texture, motion, and mobile behavior through comparative iterations.

## Decisions and open questions

**Decided for this phase:** retain the black-and-pink lineage; work locally and separately from production; compare all three directions against a shared sample; preserve a clear Index; do not treat this sketch as a final design.

**To decide together:** which direction or combination feels most like Smriti; how personal interests and writing should appear alongside research; which relationships deserve editorial explanation; how much motion and zoom are useful; whether Explore or Index should be the default; how to integrate the chosen approach into Hugo without breaking established URLs.

## Next iteration

Review the lab together, pick the strongest qualities of each direction, then develop a more expressive visual study using real content and a small set of explicitly explained relationships. Validate the interaction and accessibility before selecting technology or changing production templates.

## Revision: emergent organization (2026-11-27)

### Design philosophy

The initial particle, energy and atlas sketches read as separate points rather than a coherent system. The current experiment concentrates on one organizational direction: nested neighborhoods, porous territories, and interfaces between them. Molecular assembly, phase separation and free-energy landscapes are organizational metaphors, not claims that the layout calculates actual physical energies. More effects or random dots are not substitutes for structure.

Five proposed territories are Research / Understanding, Engineering / Building, Playground / Experimenting, Notebook / Thinking, and Beyond Science / Creating. Their current visual extents are editorial design choices, not quantitative measures of accomplishment. Some areas are deliberately sparse: prospective topics and creative work remain potential additions, not completed projects. About, CV/experience and Contact are persistent direct links.

### Shared prototype model and spatial rules

`state-space-prototypes/app.js` holds a small illustrative dataset of existing project pages, published writing and a documented research method. Each item has a stable ID, type, summary, primary subcluster, weighted regional memberships, details and actual source links. Explicit editorial relationships have explanatory text. Both modes and all variants consume this same sample; Hugo Markdown remains the production source of truth. To extend the experiment, add an item with a unique ID, valid subcluster and nonzero region weights, then add only justified relationships; layout initializes deterministically from that ID. In a production implementation this metadata should be generated from or alongside Hugo content, not maintained as a competing copy.

The layout blends hand-authored subcluster anchors with membership-weighted region anchors, seeded offsets, weak stabilization and local collision repulsion. This is a deterministic, bounded layout heuristic, not a molecular simulation. Multiple memberships position interdisciplinary projects toward shared areas; the extent to which each variant privileges membership differs. Soft regions are not nodes, and no decorative edges are generated. All visible particles are data-bearing; there are no atmospheric particles in this iteration. Adding more content has not yet been stress-tested, and fixed anchor positions and the simple collision solver will need revision for a substantially larger collection.

### Comparative prototypes

- **A — Hierarchical:** strongly favors subcluster anchors, with narrower territories. Best hypothesis for seeing local research themes, but manually curated group centers may understate cross-region memberships.
- **B — Overlapping:** favors weighted region centers and expands territory fields. Best hypothesis for making interfaces and interdisciplinary work legible, but can compress disparate items toward shared centers.
- **C — Density field:** blends the two, adds item-centered soft fields and illustrative contours. Best hypothesis for seeing basins and density, but contour rings are schematic rather than computed isolines, and may imply more quantitative precision than intended.

World, Region, Project and Contribution views progressively show regions, subcluster labels and items, methods and explicit relationships, then links to real content. Changing scale updates the SVG viewBox around the same layout; it does not yet animate the transition. Explore and searchable Index preserve selected content when switching. Project selection is available through keyboard-operable SVG controls and a conventional list; the prototype is static, so there is no perpetual motion. There is no wheel/pinch zoom or URL-deep-linking yet.

### Evaluation status and next decisions

The three variants are hypotheses to review, not verified successes. Check without labels whether the territories and their internal neighborhoods remain distinguishable; inspect whether binding affinity and the simulation workspace read as interfaces; compare whether each scale reveals useful new information and retains context. Try adding a few real items to test collision behavior and region legibility, and test search, keyboard focus, screen readers, contrast, narrow screens and performance in an actual browser. Browser preview was unavailable during this iteration, so visual and interaction quality remain unverified. Decide together whether the clearer hierarchy of A, the shared interfaces of B, or the basins of C (or a combination) best communicates the intended system before any production redesign.

## Iteration 3: a living density field (2026-11-27)

### Direction and motion philosophy

Smriti selected the density-field study as the foundation. The content, region anchors, density fields, and stable project-marker positions remain the same across all three new motion studies. The prior iteration is preserved at `state-space-prototypes/baseline-iteration-2/` (opened with the density variation selected). The other organizational studies remain available there for historical comparison. This is still isolated from production.

The density landscape is the comparatively stable structure. Small moving strokes are atmospheric and carry no project identity; larger outlined, selectable markers represent actual content. Local motion approximates a contour-tangent vector field in each elliptical basin, with spatially varying speed, weak outward-boundary restoration, and smooth low-frequency perturbations. This is a design heuristic, not a calculated free-energy flow or a physical simulation. Project markers do not drift.

Exchange is restricted to Research–Engineering, Engineering–Playground, Research–Notebook and Playground–Beyond Science. Atmospheric particles traverse curved paths in both directions, with a fixed local population per region and paired exchange flows. The last pathway is a prospective creative connection, not a claim that a generative-art project already exists. Trails are short, and the trajectories are suggestive rather than scientifically measured transport.

### Motion studies and controls

- **A — Local circulation:** basin flow only; no exchange particles are visible.
- **B — Exchange:** the same local flow plus curved exchange on the four selected pathways.
- **C — Responsive field:** the B field, with a modest local speed and pathway visibility increase and basin emphasis on region hover or keyboard focus. All studies use the same spatial camera and content so the field can be compared directly.

A development-only disclosure provides speed, noise, circulation, exchange intensity and camera-duration controls, plus pause. Motion uses elapsed time with a capped frame delta and pauses in hidden documents and Index mode. A reduced-motion preference starts the field paused and makes camera changes immediate; the visitor can explicitly resume atmospheric motion. The particles are hidden from assistive technology and the conventional Index remains available.

The camera interpolates the SVG viewBox for spatial travel, keeps surrounding fields in view, and provides a history-based Step back control. The region navigation row permits lateral travel without returning to World. Labels fade in at more detailed scales. Explore and Index continue to share the sample and preserve the selected item. This is semantic camera navigation rather than free-form wheel/pinch zoom; transitions and keyboard focus still need hands-on review.

### Study results and evaluation still needed

Automated checks exercised fixed-seed layout stability, finite bounded local trajectories over 96 simulated seconds, the presence/absence of exchange in the corresponding studies, lateral navigation and history, and retained selection in Index. These are functional checks, not aesthetic judgments. The browser preview host was unavailable during this iteration; no visual, touch, screen-reader, frame-rate or device testing was possible. In particular, the perceived fluidity, density balance at regional interfaces, label timing, performance of SVG particle updates on mobile, and whether the Playground–Beyond Science path reads naturally remain open evaluation questions. Do not consider the acceptance criteria met until the studies are viewed and compared with Smriti on desktop and mobile.

## Iteration 4: collective migration (2026-11-27)

### Chosen direction

Smriti prefers collective migration. The previous circulation and exchange studies are superseded; the stable density fields and semantic territories remain the spatial foundation. The iteration 2 static density-field baseline remains at `state-space-prototypes/baseline-iteration-2/`. Work is local and remains outside Hugo's production inputs.

### Collective behavior

The atmospheric layer now uses a bounded, modified flocking model: local cohesion, velocity alignment, short-range separation, subcluster attraction, basin confinement, damping and small smooth perturbations. It is a visualization heuristic, not a physical model or a measurement. Content markers remain distinct, keyboard-operable and independent of the atmospheric simulation. No particles travel on predefined curves. A capped time step and speed limit help keep motion bounded.

Four conditions share the same field rather than separate animations: equilibrium keeps local subclusters near their basins and allows occasional small-group migration; hover or keyboard focus supplies an attraction field; following a connection between approved neighboring territories gives a small group a destination while local interactions still determine individual paths; entering a region strengthens attraction to its nearby theme basins. The force response and interest field evolve over time rather than moving particles instantly. The four permitted regional connections remain Research–Engineering, Engineering–Playground, Research–Notebook and Playground–Beyond Science; the last is a prospective thematic connection, not a claim of completed creative work. Reassembly is currently an approximate attraction to nearby theme anchors, not an inferred scientific clustering result.

Cohesion, alignment, separation, attraction, migration intensity and damping are available in the development controls. Reduced-motion settings start motion paused, camera transitions become immediate, and a visitor can choose to resume. Hidden pages and Index mode stop the atmospheric animation. Motion, camera and semantic content remain separate.

### Curiosity lenses

Assembly & dynamics, Molecular tools, and Learning & expression are editorial lenses on the same existing sample. A lens gathers its relevant content markers modestly toward their shared center and highlights them, while applying attraction around associated regions to the atmosphere. Other markers remain present and selectable. Index retains all content and prioritizes and labels matching items, and selected content survives mode or lens switches. These are illustrative editorial associations, not a new source of truth; clearing the lens restores original positions. The explicit lens membership lists should be revisited with Smriti before any production adoption.

### Verification and open evaluation

Local functional checks exercised bounded trajectories over 40 simulated seconds, deterministic underlying content positions, permitted versus disallowed region migration, navigation history, and lens and Index selection. Hugo still builds without including the prototype. Browser access was unavailable in the earlier iterations and this iteration has not been visually verified; group coherence, the aesthetic quality of dispersal and reassembly, the legibility of lens-based repositioning, keyboard and screen-reader behavior, and mobile frame rates remain to be evaluated. The current pairwise neighbor search is quadratic in the number of atmospheric particles and may need a spatial index if the population grows. The lens repositioning currently occurs on selection rather than interpolating between marker positions; camera movement remains animated when motion is enabled. These are prototype limitations, not verified acceptance criteria.

## Iteration 5: regional excitation and relaxation (2026-11-27)

This revision supersedes iteration 4's hover emphasis: cursor presence is now an external perturbation of a region's dynamics, and the basin highlight is no longer activated. Pointer position selects an elliptical territory, not a particle destination. Keyboard focus on a region or content item can excite its associated territory. Each region has an independent activity variable that approaches an equilibrium plus the excitation strength on entry and decays toward equilibrium on exit, with separate tunable timescales. Activity affects particle speed limits, collective alignment, coherent fluctuations, and the rate at which nearby particles are recruited into a migrating group. The simulation retains the existing density fields and stable content layout.

Groups are recruited from nearby particles in an excited source and biased toward one of its semantically connected territories; cohesion, separation and alignment continue to influence individual trajectories. Particles retain their home-region membership and return when activity subsides or a trip ages out. This bounds regional population loss; visible density is still approximate during transit. The cursor does not pull particles toward its precise coordinates. The development controls expose equilibrium activity, excitation strength and timescale, relaxation timescale, maximum speed, cohesion, alignment, migration intensity, and group size. The optional diagnostics show actual per-region activity, mean speed in SVG units per second, and the count of particles on trips, attributed to their home region.

A deterministic numerical check (`node state-space-prototypes/tests/collective-dynamics.cjs`) measured Research after 30 seconds of equilibrium and then 20 seconds of excitation: activity 0.06 → 1.06, mean speed 0.84 → 6.00, and traveling particles 0 → 6. Three seconds after switching to Engineering, Research activity was 0.80 while Engineering rose to 0.69; after 100 seconds without interaction Research returned to activity 0.06, speed 0.70, and zero travelers. These are simulation checks, not visual or usability validation. Hugo's isolated build also passed. Browser access has not been available, so visual coherence, touch interaction, screen-reader behavior and device performance remain open. A lens can still reposition content immediately; it is independent of the atmospheric excitation.

## Iteration 6: particle-derived density contours (2026-11-28)

The former fixed rings and filled elliptical regions are removed from the active prototype. The semantic anchors and confinement forces remain as an invisible organizing potential; their diagnostic ellipses are only shown when the density debug option is enabled. The visible field is estimated from the instantaneous atmospheric particle positions on a 57 × 39 grid at 25-unit spacing using truncated Gaussian kernels. A marching-triangles isocontour extraction produces line geometry and the lowest-density fill from the sampled field. The combined field includes particles regardless of home region, so an arriving group contributes to the receiving area's density. This is a visualization of the particle simulation, not a measured physical density or free-energy surface.

Spatial smoothing comes from the kernel bandwidth; an exponential temporal filter smooths successive grid samples. Density is recalculated independently of particle frames, by default eight times per second. Development controls expose kernel bandwidth, number of contour levels, smoothing time, confinement strength, and update frequency. In the optional density debug view, sage dots show the sampled instantaneous field after temporal smoothing and dashed gold ellipses indicate the stable semantic potential. Existing activity diagnostics remain separate.

The deterministic numerical check verifies that displaced particles alter the grid and extracted isocontour paths, that the kernel is spatially localized, and that update cadence and temporal smoothing work. On the local machine, a JavaScript-only benchmark measured roughly 9 ms per grid plus four contour calculations; this excludes SVG creation, browser rendering, other work, and mobile devices. The prototype still needs browser review for aesthetic quality, bridges and merging, real rendering performance, and accessibility. Density fields and contour geometry can only display structures supported by the number, placement and bandwidth of particles; bridges and detached islands are possible outcomes, not guaranteed. The static baseline and production Hugo site remain untouched.

## Iteration 7: one level of organization at a time (2026-11-28)

The density field and collective dynamics remain the visual and behavioral foundation. The interpretation is now scale-dependent: at World scale the regions themselves are the prominent attractors; at Region scale existing projects and other published content are the selectable attractors; at Project scale the selected item's major components become the visible organizing structures. The contribution view continues to expose the underlying page, code and demo links. Research methods, themes and concepts remain part of the semantic model and project descriptions rather than appearing as an additional simultaneous layer of nodes. The existing Index still includes the research method and retains the same underlying content model, identity, selection and URLs.

The regional migration pairs now carry editorial context. When a visitor hovers or focuses an active source region and an outgoing group is actually migrating, a quiet contextual label names its shared theme; it disappears when the interaction or outgoing trip ends. Research–Engineering represents molecular simulation and computational methods; Engineering–Playground represents experimental scientific software; Research–Notebook represents scientific questions and reading. Playground–Beyond Science is explicitly labeled a future possibility, not an existing creative project. This meaning is contextual and interpretive: the atmospheric particles are not records of particular projects or measured flows. Project-to-project relationships remain available in the detail panel without becoming additional landscape nodes.

Automated checks exercise the world, region and project visibility hierarchy, and verify that a migration label appears for an actual outgoing Research–Engineering group and hides when attention leaves. Density and dynamics checks still pass. A browser review is still needed to evaluate the component labels, contextual wording, responsive layout and accessibility in use; no production deployment is implied.

## Iteration 8: intellectual threads (2026-11-28)

A migrating collective represents an activated intellectual thread: a shared concept, method, question or relationship between parts of the work. Individual particles do not correspond to individual projects, papers or ideas. At equilibrium they suggest latent intellectual activity and connections; interaction activates the collective field. The density estimate remains derived from particle positions, and the dynamics remain illustrative rather than a claim that the movement is measured data.

The prototype's regional relationship model now records stable IDs, region endpoints, a thread name, a short explanation and IDs of associated existing content. The initial supported threads are Molecular simulation (Research–Engineering; HBV modeling and molecular tools), Scientific tools in development (Engineering–Playground; the in-development simulation workspace), and Understanding assembly pathways (Research–Notebook; HBV kinetic Monte Carlo and writing on Markov State Models). The speculative Playground–Beyond Science connection has been removed from migration because the current sample does not establish an existing project for it. These curated associations are interpretive and should be reviewed alongside the underlying pages before production.

After entering a region, a compact selector offers only its relevant threads. Selecting one names both endpoints, explains their relationship, links to associated content, and offers navigation to the other region. A subtle dashed trace is a persistent symbolic guide, not a particle trajectory; matching traveling collectives are emphasized and other traveling groups recede. The selected meaning and trace persist when the collective is temporarily absent, and the panel remains usable in Index and with motion paused. The source–destination camera framing applies at Region scale; Project scale keeps the components readable. Clearing the thread restores the ordinary field. No new permanent graph nodes or labels are introduced, and selections remain available while switching Explore and Index.

Automated checks cover selection, contextual explanation and destination, the trace, matching particle emphasis, Index persistence and clearing, along with existing dynamics and density checks. The Hugo build excludes the prototype. Browser access was unavailable in earlier work, so the legibility of the trace, visual emphasis, keyboard focus, responsive layout and whether visitors understand the metaphor still need hands-on testing. The original static density baseline and the production website remain unchanged.

## Iteration 9: migration as the connection (2026-11-28)

This revision supersedes iteration 8's symbolic dashed trace: no independent connection line, arrow, or bridge is drawn. A coherent population of existing particles represents an intellectual thread being transferred between contexts; an individual particle is not a named idea. The density field remains computed only from particle positions, so any detached basin, protrusion or bridge is an outcome of the simulation and kernel estimation.

The previous implementation gave individuals a shared destination and slightly increased local neighbor weights, but did not give the population an explicit shared state. A single migration event now recruits nearby existing source particles and tracks a group centroid and collective velocity. It passes through nucleation, detachment, transport, and integration; cohesion, alignment and separation remain local, while shared group forces maintain coordination. At integration, the transferred particles join the destination region. Recruitment limits leave a minimum population at the source and cap the receiving population. Only one group migrates at a time. Selecting a thread starts its collective when motion is enabled, or queues it behind an existing event; when motion is paused the explanatory thread panel remains available without forcing animation. The visible name and contextual panel identify the actual intellectual relationship without requiring a moving particle to be clicked.

A deterministic simulation check ran without using a relationship label or route overlay. Its six-particle group progressed through all four modeled phases, traveled about 264 landscape units, reached within 61 units of the destination center, stayed within about 21 units of its centroid, and transferred its members to the destination. It also checks that a second concurrent group is rejected and that the density contours depend on particle positions. These measurements establish numerical group coherence and modeled integration; they do **not** establish that a human can visually recognize origin, coherent transport, destination or incorporation. Browser access has not been available for a label-free visual review, and the appearance of density bridges or detached basins is not guaranteed. Inspect the motion without labels in a browser before judging those criteria. The production website remains untouched.

## Iteration 10: knowledge as a particulate medium (2026-11-28)

The current density, typography, colors, content and semantic relationships remain the common foundation. The preceding implementation is preserved at `state-space-prototypes/baseline-iteration-9/`; the earlier static density baseline remains at `baseline-iteration-2/`. Individual particles discretize a conceptual medium of knowledge and do not individually represent content. A moving population represents the shared thread named in its contextual label. The sampled density and contours are computed from those same particles; no decorative route, bridge, or separate stream geometry is drawn.

The active lab now contains three comparable studies selected above the lens controls. All start from the same seeded arrangement of 480 particles, with smaller, less prominent marks and the same density estimator and semantic model. Study changes apply to the next migration so an in-progress population is not abruptly rearranged:

1. **Clusters:** a compact group nucleates and departs together, with strong centroid cohesion.
2. **Streams:** the same-sized group releases progressively and uses weaker centroid attraction, producing a longer population with internal motion.
3. **Density channels:** a larger population releases progressively with broader cohesion, seeking a wider redistribution and greater contribution to the density between regions. The channel is not guaranteed to form: it depends on the real particle positions, sampling bandwidth and contour levels.

The kernel contributions are scaled for the larger sample so contour thresholds remain comparable in magnitude. The default density refresh rate is reduced from eight to four updates per second to limit computation. Local neighbor lookup now uses a spatial grid rather than comparing every particle with every other particle. Individual marks, density contours and movement are generated from the same simulation; region anchors remain the organizing potential. The original thread labels, accessible Index, motion pause and reduced-motion handling are retained.

A deterministic numerical run found the cluster and stream each recruited 40 particles; their maximum extent along the source–destination axis was approximately 121 and 204 landscape units, respectively. The channel study recruited 48 under the source and destination population limits and reached a maximum cross-axis span of about 145 units, versus 112 for the stream. These are geometric measurements from one seeded simulation, not proof of perceived fluidity or a visible continuous channel. All studies completed their migration and integration in the test, and displaced particles changed the contour geometry. On this machine, a JS-only grid and four-contour benchmark ranged roughly 27–43 ms per update; it excludes SVG rendering and other work. The higher count and actual browser and mobile frame rates require evaluation before choosing a direction. Browser access has not been available, so visual structure, negative space, readability, perceived cohesion and accessibility remain unverified.

## Iteration 11: projects as local attractors (2026-11-30)

This experiment responds to difficulty seeing clearly defined flows between sections. The prior dense-medium version is preserved at `state-space-prototypes/baseline-iteration-10/`. The production site remains untouched.

Each existing project or other selectable content item now provides a local equilibrium anchor for a share of the particles belonging to its region. Their positions are initialized around the same semantic coordinates as the content markers; the density contours continue to be calculated from those particles. The category anchors remain as a fallback for regions without mapped content and for broad confinement. Shared content can have a local population in more than one region. The existing sample remains an editorial prototype, not a complete content migration.

Hover no longer excites the system or starts migration. Selecting a content item via pointer, keyboard or Index supplies a short-lived perturbation to its region. Where the item has a curated regional thread, the prototype selects that thread and recruits a migrating group near the selected item. The Region view stays visible and the camera frames the thread's two regions, making source and destination easier to inspect. Items without a supported thread receive a local perturbation without an invented connection. Selecting an explicit thread also excites its source. Movement remains suppressed when the visitor has paused it or reduced motion starts it paused; the content remains readable. Normal small equilibrium fluctuations remain, and an already-running migration completes rather than being abruptly replaced.

The numerical checks verify quiet equilibrium without spontaneous migration, an actual click on HBV Monte Carlo recruiting particles from that project's local population and selecting a supported connection, and consistent selected content in Index. The three existing medium studies and particle-derived contour checks still pass. These checks cannot establish that a visitor can visually follow the transition or distinguish source from destination: the browser host has been unavailable, so desktop/mobile visual, keyboard and accessibility review remains open. A local benchmark of density computation still excludes browser rendering.


## Iteration 11: steady exchange and project connections (2026-11-30)

The world view experiments with small, continuously cycling populations on supported field relationships. Paired movements preserve each particle's home population; their motion is illustrative and should not be confused with measured equilibrium or a proven invariant density. Select a project to compare all its curated relationships moving together with selecting one connection at a time. Connection explanations and source links are available alongside the landscape. Motion pause and reduced motion retain static connection cues. This is a local experiment and needs visual and accessibility review in a browser.

## Two levels of flow (2026-11-30)

The interaction now separates the steady exchange between overarching fields from the project view. In the world and region views, paired cycling populations move between supported fields while retaining their home assignments; field populations do not accumulate or deplete. The local particle motion is an illustrative equilibrium, not a verified physical steady state. Selecting a field thread explains the relationship without triggering a one-way migration. Selecting a project reveals movement along its curated project relationships, with all-at-once and one-at-a-time controls. Pause and reduced motion preserve static connections and explanations. Browser review is still needed to assess whether these two scales are visually clear.

## Project-level focus (2026-11-30)

Field-level exchange and field navigation are paused in the active study. The overview shows selectable project and writing markers directly. Selecting one gives nearby particles a brief outward impulse and reveals its curated connections, with all-at-once and one-at-a-time views. The field-based simulation and older studies remain in the code as an internal scaffold, not visible field-level claims. Motion pause and reduced motion suppress the impulse while keeping connection information available. Visual review remains open.

## Compact project view (2026-11-30)

Project selection keeps the local landscape and curated connections visible beside a shorter summary. Methods are in an expandable section, and links remain accessible. The selected project marker can be activated again by pointer or keyboard to repeat its local perturbation. Reduced motion and pause retain the content without triggering the impulse.

## Project-only opening view (2026-11-30)

The opening view starts directly with project and writing markers. Field names, navigation, exchange, field-specific colors, and field diagnostics are not presented. The earlier region model remains an internal positioning and simulation scaffold for this prototype; it is not a displayed level of navigation.

## Fields restored (2026-11-30)

The overview and navigation again show the overarching fields; selecting one reveals its projects and writing. Project selection retains compact details, local perturbations, and curated project connections. Field-to-field exchange remains paused.

## Halo study (2026-11-30)

The visible particle and contour presentation is paused. Projects have softly fluctuating halos; selecting a project produces a brief ripple and reveals animated pulses along curated connections. Field navigation remains. Pause and reduced motion stop halo movement and suppress the ripple, with static connections retained. The earlier particle simulation remains hidden as an experimental scaffold. Visual review is still needed.

## Illustrative potential landscape (2026-11-30)

The active prototype now draws nested contour wells around visible projects. Selecting a project highlights its well and shows a ripple and animated connections to related items. Wells and contours are illustrative, not computed physical potentials; their dimensions do not encode importance or relationship strength. The earlier particle layer remains hidden. Browser visual review remains open.

## Field wells (2026-11-30)

The field overview now also uses broad illustrative contour wells. Selecting a field reveals the smaller project wells, and selecting a project reveals its connections. Contours do not encode measured potential energies or importance; field-to-field exchange remains paused.

## Field hover and overlap (2026-11-30)

Hovering a field on the map briefly previews its project view; moving off the map returns to the overview. Clicking a field pins it, and keyboard and touch navigation remain available. Projects with at least two memberships of 0.2 or greater are placed toward the middle of their associated fields and shown on the overview. Placement remains editorial and approximate, not a quantitative overlap calculation. Browser review remains needed.

## Full-screen study (2026-11-30)

Hover previews are disabled. The desktop landscape fills the viewport, with field and project selection by click and the inspector alongside it. Narrow screens use a vertically scrollable layout to retain access to controls and details. Visual browser review remains needed.

## Clear field overview (2026-11-30)

The overview now presents five separated, selectable field islands, without project markers. Opening a field reveals its projects and writing; shared projects can appear in multiple fields. This treats fields as navigation choices rather than suggesting a precise spatial overlap. Project potential wells and curated connections remain available after selection.

## Field view framing (2026-11-30)

The field camera now frames its visible projects, with space around their wells and labels, rather than using a fixed field-sized window. Empty fields retain the default framing.

The desktop field view now uses the full landscape width and tighter framing; project details return when a project is selected.

## Overlap context (2026-11-30)

The opened field view includes faint contextual shapes and labels for other fields sharing visible content. These are visual cues positioned near shared projects, not measured field boundaries; field overview remains uncluttered.

## Short project labels (2026-11-30)

Landscape markers and connection lists use concise names; the selected item details and Index retain the full titles. Accessible marker labels also retain full titles.

## Field attractors (2026-11-30)

Field islands pulse subtly in the overview as an illustrative attractor cue. After selection, field and neighboring overlap boundaries are static and dashed. Pause and reduced motion stop the overview pulse.

Field overview attractors now use nested contour wells consistent with project wells, scaled for fields. Opened field boundaries remain static and dashed.

Overview field wells overlap to suggest projects can span several fields. Their overlapping geometry is illustrative; project memberships supply the actual associations.

## Site navigation (2026-11-30)

A snapshot of the current explorer is available at `static/state-space-explorer/`, linked from the Hugo main menu as State Space Explorer. It is an experimental separate page; the working prototype remains in `state-space-prototypes/`. The static snapshot must be refreshed deliberately when the lab changes.

The curiosity lens controls were removed from the working prototype and site snapshot.

## Langevin well experiment (2026-11-30)

The local lab tests overdamped Langevin motion for the visible field and project contours around fixed semantic centers: dX = −kX dt + √(2D) dW, independently in two axes. The exact Ornstein–Uhlenbeck time step is used, with small display bounds, and clicking does not move field boundary outlines. The markers, labels, semantic positions, and project connection paths remain fixed; the contour movement is illustrative and the parameters have no physical units. Pause and reduced-motion stop the dynamics. This experiment is local only; the published snapshot is unchanged.

## Cursor and ensemble comparison (2026-11-30)

The local lab offers two overdamped Langevin studies. Cursor double uses a moving harmonic pointer tether plus a smooth weighted attraction to visible wells and Gaussian noise; it is a driven system, not an equilibrium sample. Ensemble uses 16 independent OU trajectories centered on the selected field or project. Contours are fixed and fade outward; they are illustrative rather than empirically measured probability levels. Reduced motion and pause stop both. Neither study changes the published snapshot. Browser review remains needed.

## Saved comparison snapshot

The current local cursor-double and ensemble comparison is saved at `state-space-prototypes/iteration-12-langevin/` with its own README and test. It is separate from the website snapshot and has not been published.

## Cursor-guided ensemble

In the working lab, ensemble particles experience independent noise plus harmonic attraction to both the selected basin and the pointer. When the pointer leaves, they relax toward the basin. While guided they sample a driven, pointer-dependent potential; the original stationary ensemble remains in the saved iteration-12 snapshot. The production explorer is unchanged.

## Shared 3D potential surface (2026-12-04)

The prior 3D study rendered a separate rectangular mesh for every field or project. The active prototype now constructs one obliquely projected height field per view and combines the contributions of all visible attractors into that shared surface. Overlapping wells combine smoothly; the geometry is illustrative and does not represent measured free energy or project importance. World, field and selected-project views each use their own single surface for the attractors visible at that scale. The existing contour option, navigation and project content remain available. Browser visual review is needed to assess projection, labels and framing; no production deployment is implied.

## Interactive 3D explorer (2026-12-04)

The active local prototype now uses a single perspective-projected 3D height field as its explorer, with the existing fields and projects placed at the wells appropriate to the current scale. Visitors can drag to rotate or use labeled rotate and tilt buttons; field selection, project details, relationships, Index, and direct About/CV/Contact links use the existing content model. The surface is an illustrative combination of wells, not a calculated energy landscape. The previous projected 2D explorer is retained in `state-space-prototypes/baseline-before-3d-explorer/`. The 3D renderer uses SVG polygons and a mathematical perspective projection, without a new dependency or a WebGL requirement.

Automated structural checks exercised World, Field and Project views and verified that each builds one shared terrain with interactive markers, and that camera rotation changes the projection. Browser visual, touch and accessibility review has not yet been performed; label overlap, depth ordering, small-screen performance and the subjective feel of navigation need that review. Production is not changed.

## 3D palette and spacing (2026-12-04)

The local 3D explorer now shades the shared terrain in gray, muted pink and near-black, with pale markers and white labels. Its visible project layout uses a deterministic spacing pass: unrelated items repel at a larger distance while the curated project relationships act as weak proximity constraints. Distances are editorial cues rather than calculated scientific correlations; field overview placement remains separately arranged. Reduced framing margins give the wells more of the view. A representative automated layout check kept a related pair closer than an unrelated item, and structural checks passed for the three view scales and camera rotation. Browser review of contrast, overlap, visual spacing and mobile behavior is still needed. Production remains untouched.

## Expanding the 3D landscape (2026-12-04)

The local 3D explorer now adapts its viewBox to the available viewport, enlarges the projected spacing between wells, and extends the shared terrain beyond the visible well area so it can read as a landscape background rather than a small floating patch. The related-item proximity rules and existing palette remain. The mesh was refined to preserve detail across the larger terrain, and its framing recalculates on resize. A numerical wide-viewport check confirmed that the terrain extends across the view, and existing structural, camera and representative relationship-spacing checks passed. Visual framing, labels, rotation and performance still require browser and mobile review; no production files were changed.

## Smoother 3D surface (2026-12-04)

The active prototype uses a finer 72 × 72 mesh and colors each cell edge to match its fill, reducing the visible grid and antialiasing seams. The surface is still a mesh with flat color per cell, so it is an approximation of continuous shading. The larger SVG mesh increases rendering work; visual smoothness and rotation performance still need browser and mobile review. Camera and structural checks passed.

## Soft black-to-pink surface (2026-12-04)

The local 3D terrain now uses a smooth near-black to muted-pink gradient based on depression depth, with broader Gaussian wells for softer attractor transitions. The surface remains illustrative. Structural and camera checks passed; the appearance and rendering performance still need browser review.

## Heatmap contrast (2026-12-04)

The local 3D surface now blends near-black through muted lavender and pink to pale blush at deeper combined wells. This is an illustrative visual cue for overlapping depressions, not a measured relationship strength. Structural and camera checks passed; whether overlap is legible and the palette feels right still needs visual review.

## Varying well depths (2026-12-04)

The local 3D study now gives each field and project a stable, modest depth variation derived from its ID; it remains consistent across views. Depth is an aesthetic parameter, not a ranking, data-derived result or measured energy. Because surface color follows the combined depth, a lighter region may reflect a deeper individual well, overlapping wells, or both. Structural and camera checks passed; the effect still needs visual review.

## Relationship-shaped passes (2026-12-04)

The local 3D explorer now lowers the terrain along a smooth pass between visible projects that have a curated relationship. Unrecorded pairs receive no pass. The model accepts a strength between zero and one; existing relationships currently share the same provisional editorial default (0.7), because no relative strengths have been established. Well depths and transition geometry are illustrative, not measured energies or correlations. A numerical check confirmed that increasing an edge strength lowers the intervening pass. This iteration does not yet simulate transition rates or counts; browser review is needed to determine whether passes are visually legible. Production remains untouched.

## Default explorer viewpoint (2026-12-04)

The local State Space explorer starts with a low, reversed viewpoint approximating Smriti's reference screenshot, and Reset view restores the same camera. The exact screenshot camera values were not available, so the match is approximate and needs visual review. This is a prototype change; production remains untouched.

## Content coverage and well depth (2026-12-04)

The local 3D prototype replaces arbitrary per-ID depths with three manually assigned, provisional editorial coverage levels: 1 = brief introduction, 2 = developed item with an approach or substantial published piece, and 3 = richer material with multiple kinds of detail or artifacts. Depth indicates material available to explore, not project importance, quality, a measured energy, or relationship strength. Passes continue to represent separately curated connections. Colors reflect the resulting combined surface, so color can reflect both an item's depth and overlap with neighboring wells.

Initial field levels: Research 3, Engineering 3, Playground 2, Notebook 2, Beyond Science 2. Initial item levels: Binding Affinity ML 3; HBV mechanics, HBV kinetics, Markov models, Molecular Simulation Workspace, AgenticVMD, gaming and writing voice 2; rare-event sampling and learning to code 1. These are working judgments based on existing site content, not automated word or link counts, and should be revised as material is added or after Smriti reviews them. The scene uses the same level for an item across views; the visible well geometry can still change with neighboring items and framing. Structural checks verify that every current field and item has an ordered level; visual and usability review remains open. Production remains unchanged.

## Deeper 3D terrain (2026-12-04)

All 3D surface heights in the local prototype are scaled uniformly by 1.6 to make the depressions more apparent, preserving their relative underlying depths and passes. The color scale is normalized by the same factor so the stronger geometry does not flatten the heatmap colors. Structural and camera checks passed; visual framing and appearance still need browser review.

## Depth heatmap and legend (2026-12-04)

The local 3D surface now uses a six-stop continuous dark charcoal, gray-lavender, mauve, pink and pale-blush depth ramp, with a small accessible Higher–Deeper legend. Color follows the combined surface height, so overlapping wells and relationship passes can also affect a pixel's color; the legend indicates terrain depth, not a precise per-project content score or measured energy. Structural and camera checks passed; visual legibility remains to be checked in a browser.

## Stronger relative depths (2026-12-05)

The local 3D study now separates the three editorial depth levels more strongly. Research and Engineering remain assigned to the deepest level, reflecting Smriti's stated emphasis as well as the material available; other fields currently use the middle level. Existing project assignments remain unchanged. Depth is an editorial cue combining available content and current emphasis, not a measured energy or an objective quality ranking. The passes remain separately based on curated connections. Numerical checks confirm the level ordering; overlapping wells can affect the apparent combined surface and need visual review. No production deployment is implied.

## Landscape labels (2026-12-05)

The local 3D explorer replaces dot-and-text markers with compact, selectable dark labels. Their pale text and subtle borders are intended to sit on the terrain, with a stronger selected treatment and visible hover/keyboard focus. A screen-space spacing pass nudges overlapping labels apart. The markers retain full accessible names and the same field/project actions. Structural checks passed; actual overlap, touch target size and visual style remain to be reviewed in a browser. The production site is unchanged.
