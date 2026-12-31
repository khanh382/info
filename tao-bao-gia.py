#!/usr/bin/env python3
"""Đọc ../Bao_gia_dich_vu.xlsx, ghi bao-gia-data.js cho trang bao-gia.html.
Sau khi sửa và lưu file Excel, chạy lại:  python3 tao-bao-gia.py"""
import json, re
from pathlib import Path
from openpyxl import load_workbook
HERE = Path(__file__).resolve().parent
w = load_workbook(HERE.parent / 'Bao_gia_dich_vu.xlsx', data_only=True)
IDS = {'bảo mật': 'baomat', 'mã nguồn': 'cuuho', 'VPS': 'vps', 'AI': 'ai', 'Thiết kế': 'thietke'}

def money(c):
    v = c.value
    if not isinstance(v, (int, float)): return v or ''
    if 'đ' not in c.number_format: return str(int(v))
    return ('Từ ' if 'Từ' in c.number_format else '') + f'{int(v):,}'.replace(',', '.') + ' đ'
def low(s):  # "KHÁM MÃ NGUỒN" -> "Khám mã nguồn", giữ các chữ viết tắt
    s = s[0] + s[1:].lower()
    return re.sub(r'\b(ai|vps|ci/cd)\b', lambda m: m[0].upper(), s)

def sheet(ws):
    out = {'title': ws['A1'].value, 'lead': ws['A2'].value, 'fit': ws['A3'].value, 'groups': []}
    g = None
    for r in ws.iter_rows(min_row=4):
        a, rest = r[0].value, [c for c in r[1:] if c.value is not None]
        if a is None: continue
        t = str(a).strip()
        if not rest:
            if t == t.upper(): g = {'name': low(t), 'note': '', 'kind': '', 'rows': []}; out['groups'].append(g)
            elif g and not g['rows'] and not g['kind']: g['note'] = t
            else: out['end'] = t
        elif t in ('STT', 'Bước'):
            h = [c.value for c in r]
            g['kind'] = 'matrix' if 'Nghiêm trọng' in h else 'sum' if 'Thành tiền' in h else 'steps' if t == 'Bước' else 'price' if any('Giá' in str(x) for x in h) else 'list'
            g['head'] = [x for x in h[1:] if x]
        elif t.startswith('Tổng'): g['total'] = money(rest[-1])
        else:
            if t == '•': g['kind'] = g['kind'] or 'terms'
            g['rows'].append([money(c) for c in rest])
    return out

ov = w.worksheets[0]
o = sheet(ov)
packs = []
for q, sol, _ in o['groups'][0]['rows']:
    head, tiers = sol.split('\n')
    name, desc = head.split(': ', 1)
    p = re.findall(r'từ ([\d.]+ đ)', tiers)
    assert len(p) == 3, tiers
    packs.append({'q': q, 'name': name, 'desc': desc[0].upper() + desc[1:], 'p': p})
lv = re.search(r'Đơn giản: (.*?) Vừa: (.*?) Phức tạp: (.*)$', next(g['note'] for g in sheet(w.worksheets[2])['groups'] if 'Phức tạp:' in g['note']))
data = {'lead': ov['A3'].value, 'packs': packs, 'levels': [x[0].upper() + x[1:] for x in lv.groups()],
        'check': next(str(ov.cell(r, 1).value) for r in range(5, 17) if str(ov.cell(r, 1).value).startswith('Chưa rõ')),
        'terms': o['groups'][-1]['rows'], 'services': []}
for ws in w.worksheets[1:]:
    s = sheet(ws); s['id'] = next(v for k, v in IDS.items() if k in ws.title); data['services'].append(s)
(HERE / 'bao-gia-data.js').write_text('/* Tạo tự động từ Bao_gia_dich_vu.xlsx bằng tao-bao-gia.py. Không sửa tay. */\nconst QUOTE = ' + json.dumps(data, ensure_ascii=False, indent=1) + ';\n', encoding='utf-8')
print('Đã ghi bao-gia-data.js:', ', '.join(f"{s['id']} {sum(len(g['rows']) for g in s['groups'] if g['kind'] in ('price', 'matrix'))} dòng giá" for s in data['services']))
