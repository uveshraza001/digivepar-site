# Run: python3 check-prices.py   (needs: pdftotext)
import re,subprocess,glob
d=open("assets/data.js").read()
nums=lambda k:[int(x) for x in re.search(k+r":\s*\{([^}]*)\}",d).group(1).replace("setup:","").replace("monthly:","").split(",")]
launch,regular=nums("launch"),nums("regular")
fmt=lambda n:"\u20b9{:,}".format(n)
pdf=subprocess.run(["pdftotext","assets/digi-vepar-brochure.pdf","-"],capture_output=True,text=True).stdout
html="".join(open(f).read() for f in glob.glob("*.html"))
bad=0
for n in launch+regular:
    for name,t in (("brochure PDF",pdf),("HTML",html)):
        if fmt(n) not in t: print("MISSING",fmt(n),"in",name); bad+=1
import json,subprocess as sp
add=json.loads(sp.run(["node","-e","global.window={};require('./assets/data.js');console.log(JSON.stringify(window.DV.addons))"],capture_output=True,text=True).stdout)
for a in add:
    for v in (a[4],a[5]):
        if v and fmt(v) not in pdf: print("MISSING add-on price",fmt(v),"for",a[2],"in brochure PDF"); bad+=1
print("Prices match everywhere." if not bad else f"{bad} mismatch(es) found.")
