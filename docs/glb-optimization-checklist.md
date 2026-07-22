# Checklist: preparar un GLB real de developer para Sibbë_planos

Antes de subir un modelo real (no el placeholder Astronaut.glb) a `modelos-3d`:

1. Confirmar formato de salida: pedir GLB (no OBJ/FBX/DWG) desde AutoCAD/Revit/SketchUp.
2. Instalar gltf-transform: `npm install -g @gltf-transform/cli`
3. Optimizar antes de subir:
   `gltf-transform optimize entrada.glb salida.glb --texture-compress webp --texture-size 2048 --draco`
4. Comparar tamaño: `ls -la entrada.glb salida.glb` — objetivo referencia: <15MB para carga fluida en mobile 3G/4G.
5. Si sigue pesado, revisar polycount con el propio software del developer antes de exportar (decimation/simplify).
6. Subir el archivo optimizado a `modelos-3d` (vía seed script o dashboard) y actualizar `modelo_url` en la fila `proyectos` correspondiente.

## Referencia: medición real del placeholder (2026-07-22)

El modelo placeholder (`Astronaut.glb`, hosteado en `modelos-3d/demo/proyecto-demo.glb`) pesa **2.87 MB** (`Content-Length: 2869044`), bien por debajo del umbral de 15MB — carga rápido incluso sin optimizar. Un modelo arquitectónico real con texturas de developer casi seguro va a pesar más: aplicar este checklist antes de subirlo, no asumir que va a pesar lo mismo que el placeholder.
