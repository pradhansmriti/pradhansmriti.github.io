# Iteration 12: Langevin comparison

Saved local snapshot, November 30, 2026. This is a design experiment, not the published explorer. From the repository root run `python3 -m http.server 8000 --directory state-space-prototypes`, then open http://localhost:8000/iteration-12-langevin/.

Choose **Cursor double** to move an independent visual probe with a mouse or trackpad. It experiences a pointer tether, smooth attraction to the visible basin centers, and Gaussian noise; it is a driven system, not an equilibrium sample. Choose **Ensemble**, then select a field or project to see 16 independent overdamped Ornstein–Uhlenbeck trajectories around that center. The ring opacity falls outward as an illustrative cue; rings are not calculated or measured probability contours. Selected field boundaries stay static and dashed. The studies pause with the motion control and respect reduced motion.

The model uses abstract units. Visual appearance, accessible behavior, performance and practical meaning require browser review. The real pointer is never moved. This snapshot does not modify `static/state-space-explorer/` and has not been deployed.

Run `node state-space-prototypes/iteration-12-langevin/tests/collective-dynamics.cjs` from the repository root for numerical checks.
