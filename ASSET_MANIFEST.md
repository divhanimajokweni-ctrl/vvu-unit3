# VVU Core Estate Asset Manifest

This document lists all 3D models, textures, and data assets referenced by the VVU Core Estate architecture, their status, and location.

## Asset Inventory

### Sector 1: Urban Transit & Free City Fleet

| Asset File | Location | Status | Notes |
|------------|----------|--------|-------|
| `free_city_truck_v2.glb` | `public/surfaces/` | ⚠️ PLACEHOLDER | Minimal cube GLB; replace with real model |
| `isuzu_dmax_v1.glb` | `public/surfaces/` | ⚠️ PLACEHOLDER | Minimal cube GLB; replace with real model |

### Sector 2: Industrial Manufacturing Bay 3

| Asset File | Location | Status | Notes |
|------------|----------|--------|-------|
| `hydraulic_hpu_core.glb` | `public/surfaces/` | ⚠️ PLACEHOLDER | Minimal cube GLB; replace with real model |
| `robotic_arm_6dof.glb` | `public/surfaces/` | ⚠️ PLACEHOLDER | Minimal cube GLB; replace with real model |
| `gearbox_drivetrain.glb` | `public/surfaces/` | ⚠️ PLACEHOLDER | Minimal cube GLB; replace with real model |
| `ev_chassis_conveyor.glb` | `public/surfaces/` | ⚠️ PLACEHOLDER | Minimal cube GLB; replace with real model |

### Sector 3: Biomechanical Athletic Arena

| Asset File | Location | Status | Notes |
|------------|----------|--------|-------|
| `pilot_avatar_v1.glb` | `public/surfaces/` | ⚠️ PLACEHOLDER | Minimal cube GLB; replace with real model |
| `bodyparts3d_male_hw.glb` | `public/surfaces/` | ⚠️ PLACEHOLDER | Minimal cube GLB; replace with real model |
| `bodyparts3d_female_mw.glb` | `public/surfaces/` | ⚠️ PLACEHOLDER | Minimal cube GLB; replace with real model |

### Sector 4: SkySense Earth Observation Grid

| Asset File | Location | Status | Notes |
|------------|----------|--------|-------|
| `sentinel2_swin_h.tif` | `public/surfaces/` | ⚠️ PLACEHOLDER | Minimal TIFF header; replace with real imagery |

### Existing Assets (Already in Repository)

| Asset File | Location | Status |
|------------|----------|--------|
| `bmw_m5_f90.glb` | `public/surfaces/` | ✅ REFERENCED but not found |
| `robo_bike_v1.glb` | `public/surfaces/` | ✅ REFERENCED but not found |
| `6_axis_industrial_robot_arm.glb` | `public/surfaces/` | ✅ EXISTS |
| `spatial_rig.glb` | `public/viewer/` | ✅ EXISTS |
| `blue_bikini_portrait.glb` | `public/human-twin/` | ✅ EXISTS |
| `circulatory-system-figure.glb` | `public/human-twin/` | ✅ EXISTS |
| `digestive_system.glb` | `public/human-twin/` | ✅ EXISTS |
| `female_human_skeleton_full_body_anatomy_3d_model.glb` | `public/human-twin/` | ✅ EXISTS |
| `front_body_anatomy.glb` | `public/human-twin/` | ✅ EXISTS |
| `human_brain_cerebrum__brainstem.glb` | `public/human-twin/` | ✅ EXISTS |
| `human_organs.glb` | `public/human-twin/` | ✅ EXISTS |
| `perfect_human_body.glb` | `public/human-twin/` | ✅ EXISTS |
| `realistic_human_lungs.glb` | `public/human-twin/` | ✅ EXISTS |
| `skeleton_animated.glb` | `public/human-twin/` | ✅ EXISTS |

### Render Binding References (vercel-deploy/public/visual_twin/)

| Asset File | Status |
|------------|--------|
| `models/capsule.glb` | ❌ Not found |
| `models/body_lp.glb` | ❌ Not found |
| `models/body_smplx.glb` | ❌ Not found |
| `models/box.glb` | ❌ Not found |
| `models/free_city_truck_v2.glb` | ❌ Not found |
| `models/truck_cad_hp.glb` | ❌ Not found |
| `models/robot_box.glb` | ❌ Not found |
| `models/robotic_arm_6dof_lp.glb` | ❌ Not found |
| `models/robotic_arm_6dof_hp.glb` | ❌ Not found |
| `models/gearbox_box.glb` | ❌ Not found |
| `models/gearbox_drivetrain_lp.glb` | ❌ Not found |
| `models/gearbox_drivetrain_hp.glb` | ❌ Not found |

## Placeholder Policy

All placeholder GLB files are valid minimal glTF 2.0 files containing a single unit cube. They will load in Three.js but do not represent the actual asset geometry. Replace with production models before any live deployment.

## Entity-to-Asset Mapping

| Entity ID | Name | Asset | Sector |
|-----------|------|-------|--------|
| T01 | Free City Delivery Truck | `free_city_truck_v2.glb` | sector_1_urban |
| V01 | ISUZU D-Max Utility Vehicle | `isuzu_dmax_v1.glb` | sector_1_urban |
| V02 | BMW M5 F90 | `bmw_m5_f90.glb` | sector_1_urban |
| V03 | Robo Bike | `robo_bike_v1.glb` | sector_1_urban |
| R01 | Robotic Arm 6DOF | `robotic_arm_6dof.glb` | sector_2_industrial |
| R02 | Gearbox Drivetrain | `gearbox_drivetrain.glb` | sector_2_industrial |
| R03 | Hydraulic Power Unit (HPU) | `hydraulic_hpu_core.glb` | sector_2_industrial |
| R04 | EV Chassis Conveyor | `ev_chassis_conveyor.glb` | sector_2_industrial |
| P01 | PILOT Room Avatar | `pilot_avatar_v1.glb` | sector_3_biomechanical |
| P02 | BodyParts3D Male HW | `bodyparts3d_male_hw.glb` | sector_3_biomechanical |
| P03 | BodyParts3D Female MW | `bodyparts3d_female_mw.glb` | sector_3_biomechanical |
| S01 | Sentinel-2 SWIR | `sentinel2_swin_h.tif` | sector_4_geospatial |
