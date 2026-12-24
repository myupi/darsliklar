import bpy
D=bpy.data
for o in D.objects: o.select_set(False)
T={}
for o in D.objects:
    if o.name.startswith('Kodi_'):
        o.hide_viewport=False; o.hide_render=False; o.hide_set(False); o.select_set(True)
        if o.type=='MESH': T[o.name]=sum(len(p.vertices)-2 for p in o.data.polygons)
for k,v in sorted(T.items(),key=lambda x:-x[1])[:16]: print('TRI',k,v)
print('TRI всего',sum(T.values()))
bpy.ops.export_scene.gltf(filepath='full.glb',export_format='GLB',use_selection=True,export_animation_mode='SCENE',export_anim_scene_split_object=False,export_yup=True)
