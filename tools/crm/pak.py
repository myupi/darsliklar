# пачки по 4 задания: 4 байта длины, JSON-список [имя, размер], потом сами PNG подряд
import json, io, struct, sys
D = '/private/tmp/claude-501/s/484718414141/scratchpad/crm/'
ns = list(range(4, 43)); k = 0
for i in range(0, len(ns), 4):
    ix, body = [], b''
    for n in ns[i:i + 4]:
        for l in ('uz', 'ru', 'en'):
            nm = 'amaliy-vazifa-js-%02d-%s.png' % (n, l)
            b = io.open(D + 'js-%02d/%s' % (n, nm), 'rb').read()
            assert b[:4] == b'\x89PNG' and b[-8:-4] == b'IEND', nm
            ix.append([nm, len(b)]); body += b
    h = json.dumps(ix).encode()
    k += 1
    io.open(D + 'pak%02d.bin' % k, 'wb').write(struct.pack('<I', len(h)) + h + body)
    print('pak%02d' % k, ns[i], '–', ns[min(i + 3, len(ns) - 1)], round((len(h) + len(body)) / 1048576, 2), 'МБ')
