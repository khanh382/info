"""Gắn mã phiên bản (?v=...) vào file CSS, JS, ảnh trong các trang HTML để Cloudflare và trình duyệt
không dùng bản cũ. Chạy lại sau mỗi lần sửa file, rồi mới tải lên máy chủ."""
import hashlib, pathlib, re
goc = pathlib.Path(__file__).parent

def gan(m):
    f = goc / m[2]
    if not f.is_file(): return m[0]
    return f'{m[1]}="{m[2]}?v={hashlib.md5(f.read_bytes()).hexdigest()[:8]}"'

for ten in ('index.html', 'bao-gia.html'):
    p = goc / ten
    p.write_text(re.sub(r'(href|src)="([\w./-]+\.(?:css|js|svg|ico|png|webp))(?:\?v=\w+)?"', gan, p.read_text(encoding='utf-8')), encoding='utf-8')
    print(ten, len(re.findall(r'\?v=', p.read_text(encoding='utf-8'))), 'đường dẫn đã gắn phiên bản')
