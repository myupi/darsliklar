import json, io, subprocess, glob
D = '/private/tmp/claude-501/s/484718414141/scratchpad/crm/'
CRM = json.load(io.open(D + 'crm.json', encoding='utf8'))
assert len(CRM) == 42
out = {}
for n in range(3, 43):
    nn = '%02d' % n
    t = json.load(io.open(D + 'js-%s/t.json' % nn, encoding='utf8'))
    assert len(t['texts']) == 3 and all(t['texts']) and t['prompt'], n
    assert 'Ѐ' <= max(t['texts'][1]) and not any('а' <= c <= 'я' for c in t['texts'][0] + t['texts'][2]), n
    id_, name = CRM[n - 1]
    if name != t['names'][0]: print('название отличается', n, '|', name, '|', t['names'][0])
    out[nn] = dict(id=id_, crm=name, dir='js-' + nn, uz=t['texts'][0], ru=t['texts'][1], en=t['texts'][2], prompt=t['prompt'])
json.dump(out, io.open(D + 'zad.json', 'w', encoding='utf8'), ensure_ascii=False)
print(len(out))
fs = [D + 'js-%02d/amaliy-vazifa-js-%02d-%s.png' % (n, n, l) for n in range(3, 43) for l in ('uz', 'ru', 'en')]
io.open(D + 'spisok.txt', 'w').write('\n'.join("file '%s'" % f for f in fs))
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', D + 'spisok.txt', '-vf', 'scale=300:-1,tile=9x14', '-frames:v', '1', '-q:v', '3', D + 'vse.jpg'])
