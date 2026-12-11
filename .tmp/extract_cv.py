import pathlib, subprocess, sys, os

tmp = pathlib.Path(__file__).parent
lib = tmp / "pylib"
if not (lib / "pypdf").exists():
    subprocess.check_call([sys.executable, "-m", "pip", "install", "--quiet", "--target", str(lib), "pypdf"])
sys.path.insert(0, str(lib))
import pypdf  # noqa: E402

reader = pypdf.PdfReader(r"C:\cv\new\Nimantha_Gayan CV.pdf")
text = "\n=====PAGE=====\n".join(p.extract_text() for p in reader.pages)
(tmp / "cv.txt").write_text(text, encoding="utf-8")
print("ok", len(text))
