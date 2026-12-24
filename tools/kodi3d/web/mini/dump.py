import bpy, json
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import math, random
D=bpy.data; sc=bpy.context.scene; sc.frame_set(1); D.objects['Kodi_Palm_R'].scale=(1,1,1); a=D.objects['Kodi_Palm_R'].animation_data
if a: D.objects['Kodi_Palm_R'].animation_data_clear(); D.objects['Kodi_Palm_R'].scale=(1,1,1)
bpy.context.view_layer.update(); R=D.objects['Kodi_Rig']; out={'bones':{b.name:[list(R.matrix_world@b.matrix_local.translation), b.parent.name if b.parent else None] for b in R.data.bones},'m':{}}
print(out['bones'])
for n in ('Legs','Shirt','Sleeve_R','Hand_R','Palm_R','Label','Text_Junior','Text_Akademiya'):
    o=D.objects['Kodi_'+n]; me=o.data; me.calc_loop_triangles(); W=o.matrix_world; N=W.to_3x3().inverted().transposed()
    g={x.index:x.name for x in o.vertex_groups}; wt=[next((q.weight for q in v.groups if g[q.group].startswith('Fore')),0) for v in me.vertices] if n=='Sleeve_R' else None
    fl=not me.polygons[0].use_smooth
    out['m'][n]={'p':[round(c,5) for v in me.vertices for c in W@v.co],'n':[round(c,4) for v in me.vertices for c in (N@v.normal).normalized()],'t':[i for t in me.loop_triangles for i in t.vertices],'w':[round(x,3) for x in wt] if wt else None}
    print(n,len(me.vertices),len(me.loop_triangles),'flat',fl)
json.dump(out,open('dump.json','w'))
