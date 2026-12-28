# Run before every push: stamps a new version so open readers refresh themselves
import re,time
v=str(int(time.time()))
for f in ('lasa.html','bok.html'):
    s=open(f,encoding='utf-8').read()
    if 'const VER=' in s: s=re.sub(r'const VER="\d+"',f'const VER="{v}"',s)
    else:
        code='''<script>
// Refresh by itself when a newer version is online. Progress is saved on the device, so nothing is lost.
{const VER="%s";const chk=()=>fetch("version.txt?t="+Date.now(),{cache:"no-store"}).then(r=>r.ok?r.text():"").then(t=>{t=t.trim();if(!/^\\d+$/.test(t)||+t<=+VER)return;try{if(sessionStorage.getItem("upd")===t)return;sessionStorage.setItem("upd",t)}catch(e){return}location.replace(location.pathname+"?v="+t)}).catch(()=>{});
chk();document.addEventListener("visibilitychange",()=>{if(!document.hidden)chk()})}
</script>
'''%v
        assert s.count('</head>')==1; s=s.replace('</head>',code+'</head>')
    s=re.sub(r'src="more\.js(\?v=\d+)?"',f'src="more.js?v={v}"',s)
    s=re.sub(r'src="corner\.js(\?v=\d+)?"',f'src="corner.js?v={v}"',s)
    open(f,'w',encoding='utf-8').write(s)
open('version.txt','w').write(v+'\n');print(v)
