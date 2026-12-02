# State Space design lab

A local prototype outside Hugo production inputs. Run `python3 -m http.server 8000 --directory state-space-prototypes` from the repository root and open http://localhost:8000.

Select a field, then a project or piece of writing to send a ripple across its illustrative potential well and reveal its curated connections. Compare all connections or one at a time; select a connection for its explanation. Index searches the same sample. Motion pause and reduced motion keep connection information visible without animation. Particle marks and contours are hidden for this study. Field-to-field exchange is paused in this study. The field model remains an internal layout scaffold, and relationships are editorial choices, not measured data.

Run `node state-space-prototypes/tests/collective-dynamics.cjs` for numerical checks. See `../STATE_SPACE.md` for the design history. Browser visual and accessibility review is still needed.

For a clean full-screen landing preview, open http://localhost:8000/?landing=1. The ordinary lab remains at http://localhost:8000/.

The local study uses bounded, overdamped Langevin fluctuations for field and project contours around fixed centers. Parameters are illustrative; the production snapshot is unchanged.

Switch between Cursor double and Ensemble at the top. Move a mouse or trackpad over the landscape for the double; select a field or project for the ensemble. The pointer is never moved by the simulation.

In the working lab, the ensemble follows the pointer while also being pulled toward the selected basin; when the pointer leaves, it relaxes back. This is a driven system while the pointer is present. The saved iteration-12 snapshot preserves the earlier stationary ensemble.
