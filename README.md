# raylib 3D — a concept-per-page 3D game development site

A static, dependency-free website that teaches 3D game development with [raylib](https://www.raylib.com) (C game-programming library) to someone who already knows the 2D raylib basics. One concept per page, ending with two complete 3D game projects: a first-person Coin Collector and a wave-based FPS Shooter.

## Prerequisite

This site assumes you already know 2D raylib: the game loop, drawing, input, textures, audio, and basic collision. If not, start with the companion **learn-raylib** site first.

## Pages

| Page | Concept |
|------|---------|
| `index.html` | Home, prerequisites, learning path |
| `01-3d-coordinates.html` | Vector3, coordinate system, right-hand rule, vector math |
| `02-first-3d-scene.html` | BeginMode3D, Camera3D, DrawCube, DrawGrid |
| `03-camera.html` | Camera types, first/third person, smoothing, shake |
| `04-3d-shapes.html` | Cubes, spheres, cylinders, planes, grids, 3D lines |
| `05-models.html` | Loading .obj/.gltf, DrawModel(Ex), animations, procedural meshes |
| `06-lighting-materials.html` | Materials, tinting, rlights, fake shadows, PBR maps |
| `07-3d-input.html` | Mouse look, WASD relative movement, jumping, gamepad |
| `08-3d-collision.html` | Bounding boxes, sphere tests, raycasting, mouse picking |
| `09-project-collector.html` | Project: 3D Coin Collector (full source) |
| `10-project-shooter.html` | Project: 3D wave-based FPS Shooter (full source) |
| `11-next-steps.html` | Advanced topics, project ideas, tools & resources |

## Run locally

Any static server works, e.g.:

```bash
cd <this folder>
python3 -m http.server 8000
# open http://localhost:8000
```

Or simply open `index.html` in a browser. No build step, no dependencies.

## Structure

```
index.html, 01..11-*.html   pages
assets/style.css            theme (shared with learn-raylib / practice_raylib)
assets/highlight.js         C syntax highlighter (extended with 3D API) + copy buttons + active-nav
```
