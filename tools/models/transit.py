"""
Transit-style high-roof cargo van for the Osprey Visuals Mockup Studio.
Run with Blender's Python (bpy):  python transit.py out.glb

Blender axes: +X = forward (rear bumper at x=0, nose at x=L), +Z = up, Y = sideways (driver side is +Y
in Blender, which becomes -Z in glTF, i.e. the driver side in the studio).
Real size in metres. Part names tell the studio what gets graphics:
  Body (material Body_Paint)          -> wrapped and painted
  Glass_*, Light_*, Trim_*, Wheel_*, Mirror_*, Bumper_*  -> never wrapped
"""
import sys, math
import bpy, bmesh
import numpy as np
from mathutils import Vector
from scipy.interpolate import PchipInterpolator

OUT = sys.argv[-1] if sys.argv[-1].endswith('.glb') else 'transit.glb'

bpy.ops.wm.read_factory_settings(use_empty=True)

# ───────────── materials ─────────────
def mat(name, color, rough=0.5, metal=0.0, alpha=1.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    m.use_backface_culling = False
    return m

def coat(m, weight=0.7, rough=0.06):
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Coat Weight'].default_value = weight
    b.inputs['Coat Roughness'].default_value = rough
    return m

def srgb(h):
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple(((v + 0.055) / 1.055) ** 2.4 if v > 0.04045 else v / 12.92 for v in c)

M = {
    'paint': coat(mat('Body_Paint', srgb('f2f2f0'), 0.35, 0.05)),
    'glass': mat('Glass', srgb('10151b'), 0.06, 0.4),
    'trim': mat('Trim_Black', srgb('202224'), 0.75),
    'trimdark': mat('Trim_Inner', srgb('0c0c0d'), 0.9),
    'grille': mat('Trim_Grille', srgb('141516'), 0.5, 0.3),
    'chrome': mat('Chrome', srgb('c9ccd0'), 0.18, 0.95),
    'head': mat('Light_Head', srgb('2b3138'), 0.06, 0.7),
    'headin': mat('Light_Head_Inner', srgb('c4cad1'), 0.12, 0.95),
    'tail': mat('Light_Tail', srgb('9a0f16'), 0.2, 0.1),
    'amber': mat('Light_Amber', srgb('d9820f'), 0.25),
    'tyre': mat('Wheel_Tire', srgb('1b1b1c'), 0.92),
    'rim': mat('Wheel_Rim', srgb('a9adb2'), 0.35, 0.8),
    'hub': mat('Wheel_Hub', srgb('d2d5d9'), 0.25, 0.9),
    'fog': mat('Light_Fog', srgb('e8ecf0'), 0.1, 0.5),
    'clear': mat('Light_Clear', srgb('d9dde2'), 0.1, 0.6),
    'drl': mat('Light_DRL', srgb('ffffff'), 0.05, 0.2),
}

def obj_from_bm(name, bm, material):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    bpy.context.collection.objects.link(ob)
    me.materials.append(material)
    return ob

def smooth(ob, angle=35):
    for p in ob.data.polygons:
        p.use_smooth = True
    bpy.context.view_layer.objects.active = ob
    for o in bpy.context.selected_objects:
        o.select_set(False)
    ob.select_set(True)
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(angle))

def apply_mods(ob):
    bpy.context.view_layer.objects.active = ob
    for o in bpy.context.selected_objects:
        o.select_set(False)
    ob.select_set(True)
    for m in list(ob.modifiers):
        bpy.ops.object.modifier_apply(modifier=m.name)

# ───────────── body: lofted cross-sections ─────────────
L = 5.98
REAR_AXLE, FRONT_AXLE = 1.30, 5.05
TYRE_R = 0.356
ARCH_R = 0.47

top = PchipInterpolator(*zip(*[
    (0.00, 2.745), (0.20, 2.770), (2.0, 2.776), (3.9, 2.772), (4.22, 2.745), (4.42, 2.66),
    (4.52, 2.48), (4.58, 2.24), (4.63, 2.12), (4.98, 1.75), (5.32, 1.405),
    (5.56, 1.33), (5.80, 1.255), (5.98, 1.17),
]))
halfw = PchipInterpolator(*zip(*[
    (0.0, 1.012), (0.35, 1.03), (4.5, 1.03), (5.25, 1.025), (5.55, 1.005), (5.80, 0.965), (5.98, 0.90),
]))
bottom = PchipInterpolator(*zip(*[(0.0, 0.47), (0.25, 0.42), (5.6, 0.42), (5.98, 0.50)]))
roof_r = PchipInterpolator(*zip(*[(0.0, 0.20), (4.2, 0.20), (4.6, 0.10), (5.3, 0.13), (5.98, 0.12)]))
tumble = PchipInterpolator(*zip(*[(0.0, 0.055), (4.2, 0.055), (4.62, 0.16), (5.3, 0.11), (5.98, 0.06)]))

def ease(t):
    t = min(1.0, max(0.0, t))
    return t * t * (3 - 2 * t)

def end_inset(x):
    r_rear, r_front = 0.07, 0.12
    if x < r_rear:
        d = r_rear - x
        return r_rear - math.sqrt(max(r_rear ** 2 - d ** 2, 0))
    if x > L - r_front:
        d = x - (L - r_front)
        return r_front - math.sqrt(max(r_front ** 2 - d ** 2, 0))
    return 0.0

NB, NC, NS, NR, NT = 4, 5, 16, 10, 14  # points: bottom, bottom corner, side, roof corner, roof

def half_section(x):
    """Points (y_side, z_up) from bottom centre round the +Y side to the roof centre."""
    ins = end_inset(x)
    w = float(halfw(x)) - ins
    t = float(top(x)) - ins
    b = float(bottom(x)) + ins
    rb = 0.05
    rt = min(float(roof_r(x)), (t - b) * 0.3)
    tb = float(tumble(x))
    pts = []
    for i in range(NB):
        pts.append(((w - rb) * i / NB, b))
    for i in range(NC):
        a = -math.pi / 2 + (math.pi / 2) * i / NC
        pts.append((w - rb + rb * math.cos(a), b + rb + rb * math.sin(a)))
    y0, y1 = b + rb, t - rt
    for i in range(NS + 1):
        z = y0 + (y1 - y0) * i / NS
        s = (z - y0) / max(y1 - y0, 1e-6)
        lean = tb * s ** 2.2
        crease = 0.011 * ease((z - 1.17) / 0.035) if t > 1.5 else 0.0  # shoulder line
        pts.append((w - lean - crease, z))
    ws = pts[-1][0]
    for i in range(1, NR + 1):
        a = (math.pi / 2) * i / NR
        pts.append((ws - rt + rt * math.cos(a), y1 + rt * math.sin(a)))
    zr = pts[-1][0]
    hood = ease((x - 5.36) / 0.12) * (1 - ease((x - 5.90) / 0.06))
    for i in range(1, NT + 1):
        yy = zr * (1 - i / NT)
        crown = 0.012 * (1 - (yy / max(zr, 1e-6)) ** 2)
        dome = 0.022 * hood * (1 - ease((abs(yy) - 0.36) / 0.07))
        pts.append((yy, t + crown + dome))
    return pts

def stations():
    xs = set(np.round(np.arange(0, L + 1e-9, 0.05), 4))
    xs |= set(np.round(np.arange(0, 0.12, 0.01), 4))
    xs |= set(np.round(np.arange(L - 0.18, L + 1e-9, 0.01), 4))
    xs |= set(np.round(np.arange(4.15, 4.75, 0.012), 4))
    xs |= {L}
    return sorted(x for x in xs if 0 <= x <= L)

bm = bmesh.new()
loops = []
for x in stations():
    half = half_section(x)
    full = half + [(-yy, zz) for (yy, zz) in reversed(half[1:-1])]
    loops.append([bm.verts.new((x, yy, zz)) for (yy, zz) in full])
n = len(loops[0])
for a, c in zip(loops, loops[1:]):
    for i in range(n):
        j = (i + 1) % n
        bm.faces.new((a[i], a[j], c[j], c[i]))
for ring, flip in ((loops[0], True), (loops[-1], False)):
    ctr = bm.verts.new(sum((v.co for v in ring), Vector()) / len(ring))
    for i in range(n):
        j = (i + 1) % n
        f = bm.faces.new((ring[i], ring[j], ctr) if not flip else (ring[j], ring[i], ctr))
bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
body = obj_from_bm('Body', bm, M['paint'])

# Wheel arches: cut with cylinders
for i, ax in enumerate((REAR_AXLE, FRONT_AXLE)):
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=ARCH_R, depth=3.0, location=(ax, 0, TYRE_R + 0.02), rotation=(math.pi / 2, 0, 0))
    cyl = bpy.context.active_object
    mod = body.modifiers.new(f'arch{i}', 'BOOLEAN')
    mod.operation = 'DIFFERENCE'
    mod.solver = 'EXACT'
    mod.object = cyl
    apply_mods(body)
    bpy.data.objects.remove(cyl, do_unlink=True)
smooth(body, 32)

# ───────────── helpers for parts laid on the body ─────────────
def polygon_bm(pts3):
    bm = bmesh.new()
    vs = [bm.verts.new(p) for p in pts3]
    bm.faces.new(vs)
    bmesh.ops.triangulate(bm, faces=bm.faces[:], quad_method='BEAUTY', ngon_method='BEAUTY')
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=12, use_grid_fill=True)
    bmesh.ops.triangulate(bm, faces=bm.faces[:])
    return bm

_bvh = None
def body_bvh():
    global _bvh
    if _bvh is None:
        from mathutils.bvhtree import BVHTree
        _bvh = BVHTree.FromObject(body, bpy.context.evaluated_depsgraph_get())
    return _bvh

def laid(name, pts3, material, axis, offset=0.004):
    """A flat outline projected along `axis` ('X' or 'Y') onto the body, hovering `offset` above it.
    Each point is ray-cast from outside towards the body; points that miss (past a rounded edge) snap
    to the nearest point on the body instead, so nothing sticks out."""
    bm = polygon_bm(pts3)
    bvh = body_bvh()
    k = 0 if axis == 'X' else 1
    for v in bm.verts:
        o = v.co.copy()
        d = Vector((0, 0, 0))
        d[k] = -1.0 if o[k] > 0 else 1.0
        loc, nor, _, dist = bvh.ray_cast(o, d, 5.0)
        if loc is None:
            q = o.copy()
            q[k] = 0.0
            # walk in from outside to the body's surface along the axis, then take the nearest point
            loc, nor, _, _ = bvh.find_nearest(o + d * (abs(o[k]) - 1.05))
        if nor.dot(-d) < 0:
            nor = -nor
        v.co = loc + nor * offset
    ob = obj_from_bm(name, bm, material)
    smooth(ob, 60)
    return ob

def side(name, pts2, material, offset=0.004, both=True):
    """Outline in side view (x, z), laid on the driver (+Y) and passenger (-Y) sides."""
    for sgn, tag in ((1, 'L'), (-1, 'R')) if both else ((1, 'L'),):
        laid(f'{name}_{tag}', [(x, sgn * 1.4, z) for x, z in pts2], material, 'Y', offset)

def front(name, pts2, material, offset=0.004):
    """Outline in front view (y, z), laid on the nose."""
    return laid(name, [(L + 0.5, y, z) for y, z in pts2], material, 'X', offset)

def back(name, pts2, material, offset=0.004):
    return laid(name, [(-0.5, y, z) for y, z in pts2], material, 'X', offset)

def mirror_y(pts2):
    return [(-y, z) for y, z in reversed(pts2)]

def box(name, size, loc, material, bevel=0.0, segs=3):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    ob = bpy.context.active_object
    ob.name = name
    ob.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        m = ob.modifiers.new('bevel', 'BEVEL')
        m.width = bevel
        m.segments = segs
        apply_mods(ob)
    ob.data.materials.append(material)
    smooth(ob, 40)
    return ob

# ───────────── black trim laid on the body ─────────────
# Rub strip along the bottom of each side, broken by the wheel arches
for i, (x0, x1) in enumerate(((0.10, REAR_AXLE - ARCH_R - 0.07), (REAR_AXLE + ARCH_R + 0.07, FRONT_AXLE - ARCH_R - 0.07), (FRONT_AXLE + ARCH_R + 0.07, 5.82))):
    side(f'Trim_RubStrip{i}', [(x0, 0.43), (x1, 0.43), (x1, 0.58), (x0, 0.58)], M['trim'], 0.006)
# Black frame round the door glass
side('Trim_WindowFrame', [(4.05, 1.43), (5.10, 1.43), (4.64, 2.09), (4.05, 2.09)], M['trim'], 0.005)
# Passenger sliding-door rail
laid('Trim_SlideRail_R', [(x, -1.4, z) for x, z in [(0.40, 1.60), (2.52, 1.60), (2.52, 1.635), (0.40, 1.635)]], M['trim'], 'Y', 0.008)

# ───────────── glass ─────────────
# Door glass: front edge follows the A-pillar
side('Glass_Door', [(4.08, 1.46), (5.06, 1.46), (4.62, 2.06), (4.08, 2.06)], M['glass'], 0.007)
# Windshield
front('Glass_Windshield', [(-0.84, 1.45), (0.84, 1.45), (0.80, 2.06), (-0.80, 2.06)], M['glass'], 0.008)
# Rear door windows
back('Glass_Rear_L', [(0.07, 1.62), (0.86, 1.62), (0.86, 2.42), (0.07, 2.42)], M['glass'])
back('Glass_Rear_R', [(-0.86, 1.62), (-0.07, 1.62), (-0.07, 2.42), (-0.86, 2.42)], M['glass'])

# ───────────── lights ─────────────
# Headlights: tall and swept, from beside the grille up the fender toward the windshield
head_front = [(0.58, 1.175), (0.95, 1.19), (1.0, 1.15), (1.0, 0.96), (0.86, 0.93), (0.63, 1.01)]
front('Light_Head_FL', head_front, M['head'])
front('Light_Head_FR', mirror_y(head_front), M['head'])
drl = [(0.62, 1.15), (0.94, 1.165), (0.95, 1.135), (0.64, 1.125)]
front('Light_DRL_L', drl, M['drl'], 0.007)
front('Light_DRL_R', mirror_y(drl), M['drl'], 0.007)
for sgn, tag in ((1, 'L'), (-1, 'R')):
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.05, depth=0.03, location=(L + 0.005, sgn * 0.80, 1.03), rotation=(0, math.pi / 2, 0))
    pr = bpy.context.active_object
    pr.name = f'Light_Head_Projector_{tag}'
    pr.data.materials.append(M['headin'])
side('Light_Head_Side', [(5.64, 1.245), (5.84, 1.222), (5.985, 1.195), (5.985, 0.97), (5.88, 0.95), (5.74, 1.09)], M['head'])
side('Light_DRL_Side', [(5.68, 1.232), (5.86, 1.212), (5.985, 1.188), (5.985, 1.165), (5.86, 1.19), (5.70, 1.215)], M['drl'], 0.007)
side('Light_Indicator', [(5.36, 0.96), (5.46, 0.96), (5.46, 1.00), (5.36, 1.00)], M['amber'], 0.005)
# Tall tail lights in the rear pillars, wrapping onto the sides
tail = [(0.86, 1.12), (0.985, 1.12), (0.985, 1.80), (0.86, 1.80)]
tail_low = [(0.86, 0.92), (0.985, 0.92), (0.985, 1.12), (0.86, 1.12)]
back('Light_Tail_L', tail, M['tail'])
back('Light_Tail_R', mirror_y(tail), M['tail'])
back('Light_Clear_L', tail_low, M['clear'])
back('Light_Clear_R', mirror_y(tail_low), M['clear'])
back('Light_Brake_High', [(-0.22, 2.60), (0.22, 2.60), (0.22, 2.65), (-0.22, 2.65)], M['tail'], 0.005)

# ───────────── trim ─────────────
# Big trapezoid grille (wider at the top) with three bright bars
front('Trim_Grille', [(-0.47, 0.68), (0.47, 0.68), (0.60, 1.15), (-0.60, 1.15)], M['grille'])
for k, z in enumerate((0.79, 0.92, 1.05)):
    hw = 0.47 + (0.60 - 0.47) * (z - 0.68) / 0.47 - 0.03
    front(f'Chrome_Grille_Bar{k}', [(-hw, z - 0.017), (hw, z - 0.017), (hw, z + 0.017), (-hw, z + 0.017)], M['chrome'], 0.009)
front('Trim_Badge_Blank', [(-0.10, 0.955), (0.10, 0.955), (0.10, 1.005), (-0.10, 1.005)], M['trim'], 0.012)
# Seams (wraps are cut at these on real vans): front door, sliding door (passenger), rear door centre, hood
def seam_v(x, z0, z1):
    return [(x - 0.004, z0), (x + 0.004, z0), (x + 0.004, z1), (x - 0.004, z1)]
side('Trim_Seam_FrontDoor', seam_v(4.05, 0.45, 2.06), M['trimdark'], 0.002)
laid('Trim_Seam_SlideFront_R', [(x, -1.4, z) for x, z in seam_v(3.95, 0.45, 2.30)], M['trimdark'], 'Y', 0.002)
laid('Trim_Seam_SlideRear_R', [(x, -1.4, z) for x, z in seam_v(2.55, 0.45, 2.30)], M['trimdark'], 'Y', 0.002)
laid('Trim_Seam_SlideTop_R', [(2.55, -1.4, 2.296), (3.95, -1.4, 2.296), (3.95, -1.4, 2.304), (2.55, -1.4, 2.304)], M['trimdark'], 'Y', 0.002)
back('Trim_Seam_RearDoors', [(-0.004, 0.5), (0.004, 0.5), (0.004, 2.55), (-0.004, 2.55)], M['trimdark'], 0.002)
# Door handles
side('Trim_Handle_Front', [(4.16, 1.33), (4.34, 1.33), (4.34, 1.37), (4.16, 1.37)], M['trim'], 0.008)
laid('Trim_Handle_Slide_R', [(x, -1.4, z) for x, z in [(3.70, 1.33), (3.88, 1.33), (3.88, 1.37), (3.70, 1.37)]], M['trim'], 'Y', 0.008)
for sgn in (1, -1):
    for z in (0.75, 1.45, 2.15):
        box(f'Trim_Hinge_{"L" if sgn > 0 else "R"}{z}', (0.03, 0.05, 0.10), (-0.012, sgn * 0.985, z), M['trim'], 0.008)
back('Trim_Handle_Rear', [(0.05, 1.25), (0.22, 1.25), (0.22, 1.29), (0.05, 1.29)], M['trim'], 0.008)

# Black arch mouldings: a band round each wheel arch
def arch_trim(ax):
    for sgn in (1, -1):
        bm = bmesh.new()
        r0, r1, seg = ARCH_R - 0.005, ARCH_R + 0.06, 40
        a0, a1 = math.radians(4), math.radians(176)
        y_out = sgn * (1.03 + 0.012)
        y_in = sgn * (1.03 - 0.03)
        rings = []
        for k in range(seg + 1):
            a = a0 + (a1 - a0) * k / seg
            c, s = math.cos(a), math.sin(a)
            cz = TYRE_R + 0.02
            rings.append([
                bm.verts.new((ax + r0 * c, y_in, cz + r0 * s)),
                bm.verts.new((ax + r0 * c, y_out, cz + r0 * s)),
                bm.verts.new((ax + r1 * c, y_out, cz + r1 * s)),
                bm.verts.new((ax + r1 * c, y_in, cz + r1 * s)),
            ])
        for p, q in zip(rings, rings[1:]):
            for i in range(3):
                bm.faces.new((p[i], p[i + 1], q[i + 1], q[i]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        ob = obj_from_bm(f'Trim_Arch_{ax:.1f}_{"L" if sgn > 0 else "R"}', bm, M['trim'])
        smooth(ob, 50)
for ax in (REAR_AXLE, FRONT_AXLE):
    arch_trim(ax)

# Wheel-well liners and the underbody, so you never see through the van
for ax in (REAR_AXLE, FRONT_AXLE):
    bpy.ops.mesh.primitive_cylinder_add(vertices=48, radius=ARCH_R - 0.01, depth=1.98, location=(ax, 0, TYRE_R + 0.02), rotation=(math.pi / 2, 0, 0))
    ob = bpy.context.active_object
    ob.name = f'Trim_WheelWell_{ax:.1f}'
    ob.data.materials.append(M['trimdark'])
box('Trim_Chassis', (L - 0.9, 1.7, 0.22), (L / 2, 0, 0.31), M['trimdark'])

# Bumpers: dark plastic, rounded, wrapping round the corners
box('Bumper_Front', (0.30, 2.10, 0.30), (L - 0.06, 0, 0.47), M['trim'], 0.08, 4)
box('Bumper_Front_Lip', (0.18, 1.70, 0.08), (L + 0.02, 0, 0.33), M['trim'], 0.03)
box('Bumper_Front_Intake', (0.02, 1.0, 0.12), (L + 0.095, 0, 0.42), M['trimdark'], 0.01)
for sgn, tag in ((1, 'L'), (-1, 'R')):
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.045, depth=0.02, location=(L + 0.09, sgn * 0.76, 0.45), rotation=(0, math.pi / 2, 0))
    fl = bpy.context.active_object
    fl.name = f'Light_Fog_{tag}'
    fl.data.materials.append(M['fog'])
box('Bumper_Rear', (0.24, 2.08, 0.24), (0.02, 0, 0.46), M['trim'], 0.06, 4)
box('Bumper_Rear_Step', (0.20, 0.9, 0.05), (-0.08, 0, 0.56), M['trimdark'], 0.015)
box('Trim_Plate_Front', (0.02, 0.52, 0.12), (L + 0.10, 0, 0.56), M['trimdark'], 0.005)
box('Trim_Plate_Rear', (0.02, 0.52, 0.12), (-0.11, 0, 0.75), M['trimdark'], 0.005)

# Mirrors: two struts from the door, a tall housing, main glass above a small spotter glass
for sgn, tag in ((1, 'L'), (-1, 'R')):
    box(f'Mirror_Strut_Top_{tag}', (0.05, 0.20, 0.035), (4.74, sgn * 1.11, 1.86), M['trim'], 0.012)
    box(f'Mirror_Strut_Low_{tag}', (0.05, 0.20, 0.035), (4.80, sgn * 1.11, 1.56), M['trim'], 0.012)
    box(f'Mirror_Head_{tag}', (0.11, 0.24, 0.44), (4.72, sgn * 1.25, 1.72), M['trim'], 0.05, 5)
    box(f'Mirror_Glass_{tag}', (0.01, 0.20, 0.27), (4.663, sgn * 1.25, 1.79), M['glass'], 0.012)
    box(f'Mirror_Spotter_{tag}', (0.01, 0.20, 0.10), (4.663, sgn * 1.25, 1.57), M['chrome'], 0.012)

# ───────────── wheels ─────────────
def lathe(name, profile, material, segs=64):
    """profile: (radius, y) points; revolved round the Y axis."""
    bm = bmesh.new()
    rings = []
    for k in range(segs):
        a = 2 * math.pi * k / segs
        rings.append([bm.verts.new((r * math.cos(a), y, r * math.sin(a))) for r, y in profile])
    for k in range(segs):
        p, q = rings[k], rings[(k + 1) % segs]
        for i in range(len(profile) - 1):
            bm.faces.new((p[i], p[i + 1], q[i + 1], q[i]))
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=1e-5)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    ob = obj_from_bm(name, bm, material)
    smooth(ob, 40)
    return ob

W = 0.235
tyre_profile = [
    (0.205, -W / 2 + 0.01), (0.215, -W / 2), (0.30, -W / 2 - 0.006), (0.338, -W / 2 + 0.012), (0.352, -W / 2 + 0.04),
    (TYRE_R, -W / 2 + 0.06), (TYRE_R, -0.045), (TYRE_R - 0.006, -0.04), (TYRE_R - 0.006, -0.03), (TYRE_R, -0.025),
    (TYRE_R, 0.025), (TYRE_R - 0.006, 0.03), (TYRE_R - 0.006, 0.04), (TYRE_R, 0.045), (TYRE_R, W / 2 - 0.06),
    (0.352, W / 2 - 0.04), (0.338, W / 2 - 0.012), (0.30, W / 2 + 0.006), (0.215, W / 2), (0.205, W / 2 - 0.01),
]
rim_profile = [(0.0, 0.085), (0.07, 0.085), (0.08, 0.08), (0.12, 0.06), (0.17, 0.07), (0.195, 0.095), (0.207, 0.10), (0.207, -0.09)]
hub_profile = [(0.0, 0.10), (0.05, 0.098), (0.068, 0.088), (0.07, 0.08)]

for ax in (REAR_AXLE, FRONT_AXLE):
    for sgn, tag in ((1, 'L'), (-1, 'R')):
        y = sgn * (1.03 - W / 2 + 0.02)
        parts = [lathe(f'Wheel_Tire_{ax:.1f}{tag}', tyre_profile, M['tyre']), lathe(f'Wheel_Rim_{ax:.1f}{tag}', rim_profile, M['rim']), lathe(f'Wheel_Hub_{ax:.1f}{tag}', hub_profile, M['hub'], 32)]
        for p in parts:
            if sgn < 0:
                p.scale = (1, -1, 1)
            p.location = (ax, y, TYRE_R)
        # Five lug holes round the steel wheel's face
        for k in range(5):
            a = 2 * math.pi * k / 5
            bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=0.017, depth=0.01, location=(ax + 0.13 * math.cos(a), y + sgn * 0.066, TYRE_R + 0.13 * math.sin(a)), rotation=(math.pi / 2, 0, 0))
            h = bpy.context.active_object
            h.name = f'Wheel_Hole_{ax:.1f}{tag}{k}'
            h.data.materials.append(M['trimdark'])

# ───────────── tidy up and export ─────────────
for ob in bpy.data.objects:
    if ob.type == 'MESH':
        ob.select_set(True)
bpy.context.view_layer.objects.active = body
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
# Negative scale (mirrored wheels) flips faces: fix normals on everything
for ob in bpy.data.objects:
    if ob.type != 'MESH':
        continue
    bm = bmesh.new()
    bm.from_mesh(ob.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(ob.data)
    bm.free()

tris = sum(sum(len(p.vertices) - 2 for p in ob.data.polygons) for ob in bpy.data.objects if ob.type == 'MESH')
print('objects', len(bpy.data.objects), 'triangles', tris)
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_yup=True, export_apply=True, export_normals=True, export_materials='EXPORT')
print('wrote', OUT)
