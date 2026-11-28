import re, subprocess, pathlib, sys

BASE = pathlib.Path(r"G:\学习资源\考研数学\考点总纲")
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

parts = ["s0.html"] + [f"s{i}.html" for i in range(1, 23)]
buf = []
for p in parts:
    fp = BASE / p
    if not fp.exists():
        print("MISSING", p); sys.exit(1)
    buf.append(fp.read_text(encoding="utf-8"))
src = "\n".join(buf)

def esc_math(text):
    def fix(b):
        # 源文件里数学内部已手写过 &lt; / &gt;，先还原成裸字符，再统一转义，避免二次转义
        b = b.replace("&lt;", "<").replace("&gt;", ">").replace("&amp;", "&")
        return b.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")
    pat = re.compile(r"\$\$(.+?)\$\$|\$([^$\n]+?)\$", re.S)
    return pat.sub(lambda m: ("$$" + fix(m.group(1)) + "$$") if m.group(1) is not None
                   else ("$" + fix(m.group(2)) + "$"), text)

out = esc_math(src)
(BASE / "考点总纲_src.html").write_text(out, encoding="utf-8")
print("src bytes:", len(out.encode("utf-8")))

url = (BASE / "考点总纲_src.html").as_uri()
dom = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-sandbox",
                      "--virtual-time-budget=180000", "--dump-dom", url],
                     capture_output=True, text=True, encoding="utf-8", errors="ignore").stdout
print("containers:", dom.count("<mjx-container"), "errors:", dom.count("mjx-merror"))
if dome := [m for m in re.findall(r"<mjx-merror[\s\S]{0,200}", dom)][:5]:
    for d in dome: print("ERR:", d[:160])

pdf = BASE / "考研数学一考点总纲.pdf"
r = subprocess.run([CHROME, "--headless=new", "--disable-gpu", "--no-sandbox",
                    "--no-pdf-header-footer", "--virtual-time-budget=240000",
                    "--run-all-compositor-stages-before-draw",
                    "--print-to-pdf=" + str(pdf), url],
                   capture_output=True, text=True, encoding="utf-8", errors="ignore")
print("pdf exists:", pdf.exists(), pdf.stat().st_size // 1024 if pdf.exists() else 0, "KB")
