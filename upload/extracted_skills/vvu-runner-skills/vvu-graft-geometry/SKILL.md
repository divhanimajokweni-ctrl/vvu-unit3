---
name: vvu-graft-geometry
description: Produces the vascular graft mesh from parametric specification using a real CAD or mesh toolchain, measures dimensions from the output file, and applies the PBR material only after the mesh exists. Use for any graft geometry, tolerance, or material work.
---

# VVU Graft Geometry

## Principle
A tolerance is a property of the output, not of the parameter. The ±0.005 mm figure is a target until a measurement from the exported mesh confirms it. The KCL script in the pasted spec is not executable here; it is a specification.

## Procedure
1. Choose a toolchain and record the choice and version (e.g. CadQuery, OpenCascade, Blender Python). Justify it against export needs (GLB, Draco).
2. Translate the profile into the chosen toolchain. Keep the parameter names from the spec so they can be audited.
3. Revolve the closed profile about Z. Export GLB. Apply Draco compression and record the compression level.
4. Measure from the file: wall thickness at several Z stations, inner and outer radii, length, and the closure of the profile. Report the measured deviation from each parameter with its method.
5. Check the lumen is open along its full length and that the flare steps match the parameters within the measured tolerance.
6. Only then apply `MeshPhysicalMaterial` in the scene. Label the view "research visualisation, not clinical".

## Required traits
- CAD and mesh literacy: profiles, revolve operations, watertightness, normals.
- Metrology awareness: knows the difference between nominal and measured dimensions.

## Access
- CAD toolchain installed and version recorded.

## Evidence to produce
- Mesh file hash, measurement script, and measured deviations table.
- Statement of the measurement method's own uncertainty.

## Out of bounds
- Any clinical, biocompatibility, or fitting claim. Route to vvu-regulatory-gate.
