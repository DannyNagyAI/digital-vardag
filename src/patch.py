"""Bygger om lektion 1 i den publicerade Digital Vardag-appen. Kör: python3 patch.py <in-mapp> <ut-mapp>"""
import sys, shutil, glob, os, re, hashlib, subprocess
src,out=sys.argv[1:3]; here=os.path.dirname(os.path.abspath(__file__))
shutil.rmtree(out,ignore_errors=True); shutil.copytree(src,out); os.path.isdir(here+'/rost') and shutil.copytree(here+'/rost',out+'/rost')
js=glob.glob(out+'/assets/index-*.js')[0]; css=glob.glob(out+'/assets/index-*.css')[0]
s=open(js).read(); cut=s.rfind(';',0,s.find('Känn igen ett bluff-sms')-6000)
# appdelen börjar vid var C8=
cut=s.rfind(';var C8=')+1 or s.find('var C8=')
head,app=s[:cut],s[cut:]
open('/tmp/app.js','w').write(app)
app=subprocess.run(['npx','-y','prettier@3','--print-width','130','/tmp/app.js'],capture_output=True,text=True,check=True).stdout
def rep(a,b,n=1):
    global app
    assert app.count(a)==n,(app.count(a),a[:80]); app=app.replace(a,b)
src=lambda f:open(here+'/'+f).read()
import json
jsx=src('lektioner.jsx').replace('var VOICE = {};','var VOICE = '+src('voice.json')+';')
new=subprocess.run(['npx','-y','esbuild@0.25','--loader=jsx','--jsx-factory=y.createElement','--jsx-fragment=y.Fragment','--charset=utf8','--target=es2022'],input=jsx,capture_output=True,text=True,check=True).stdout
def cutout(a,b,put=''):
    global app
    i=app.index(a); j=app.index(b,i); app=app[:i]+put+app[j:]
i=app.index('  mx = [\n'); j=app.index('function bx(e) {')
app=app[:i].rstrip().rstrip(',')+';\n'+new+app[j:]
cutout('function bx(e) {\n  let { screen: t, step: n, lesson: r }','var Sx = [')
k=app.index('var Sx = [')
i=app.index('function wx(e) {',k); j=app.index('var l5 = `digital-vardag-1`'); app=app[:i]+app[j:]
rep("? e : t;\n  } catch","? e : (Object.keys(t.sessions).forEach((e) => t.sessions[e].v !== 3 && delete t.sessions[e]), t);\n  } catch")
rep("""role: `status`,
                    "aria-atomic": `true`,
                    "data-speak": !0,""","""role: `status`,
                    "aria-atomic": `true`,
                    className: `sr-only`,""")
rep("""className: `hint-panel` + (n ? ` visible-hint` : ``),""","""className: `hint-panel` + (n ? ` visible-hint` : ``),
                    hidden: hasHelp(e) || !!e.pick || void 0,""")
rep("children: [Y.jsx(d, {}), e.feedback.text]","children: [Y.jsx(d, {}), e.feedback.badge, `. `, e.feedback.text]")
rep("Y.jsx(`p`, { children: r.success })","Y.jsx(Outcome, { s: t.sessions[e], lesson: r })")
rep("children: `Tryck direkt","children: `Tryck direkt",0)
rep("` Välj ”Visa ledtråd”. En ram visar var du kan trycka härnäst.`","` Tryck på ”Hjälp mig välja” eller ”Visa ledtråd”.`")
rep("""children: [Y.jsxs(`summary`, { children: [Y.jsx(ox, {}), `Ljud och textstorlek`""","""children: [Y.jsxs(`summary`, { children: [Y.jsx(ox, {}), `Uppläsning och textstorlek`""") if app.count("""children: [Y.jsxs(`summary`, { children: [Y.jsx(ox, {}), `Ljud och textstorlek`""") else rep("`Ljud och textstorlek`","`Uppläsning och textstorlek`")
rep("[100, 115, 130][e.size]","[106.25, 120, 135][e.size]")
rep("`Textstorlek` }),\n                            Y.jsx(T6","`Textstorlek`, \"data-kort\": `Text` }),\n                            Y.jsx(T6")
i=app.index("Y.jsx(`button`, { className: `primary`, onClick: () => u.current?.close(), children: `Stäng` })"); app=app[:i]+"Y.jsx(SoundSwitch, {}),\n              "+app[i:]
i=app.index("Y.jsxs(`div`, {\n                    className: `hint-panel`"); app=app[:i]+"Y.jsx(Karin, { s: e, hint: s?.text }),\n                  "+app[i:]
rep("children: `Lär dig känna igen bluff-sms och granska länkar i en mobil där allt är på låtsas.`","children: `Öva på sms, samtal och länkar i en mobil där allt är på låtsas.`") if app.count("children: `Lär dig känna igen bluff-sms och granska länkar i en mobil där allt är på låtsas.`") else rep("`Lär dig känna igen bluff-sms och granska länkar i en mobil där allt är på låtsas.`","`Öva på sms, samtal och länkar i en mobil där allt är på låtsas.`")
i=app.index("Y.jsxs(`div`, {\n                className: `help-row`"); app=app[:i]+"Y.jsx(IntroAgain, {}),\n              "+app[i:]
rep("speechSynthesis.speak(i)","(hush(), speechSynthesis.speak(i))")
rep("    function h(t, n = !1) {","    function h(t, n = !1) {\n      if (!n && introFirst(e, t)) return void (location.hash = `valkommen`);")
rep("                : l < 0\n","                : i === `#valkommen`\n                  ? Y.jsx(Intro, { start: h, size: e.size, changeSize: (n) => t({ ...e, size: n }) })\n                : l < 0\n")
rep("        l < 0 &&\n          !d &&","        l < 0 &&\n          i !== `#valkommen` &&\n          !d &&")
rep("p = d ? `Om projektet`","p = i === `#valkommen` ? `Välkommen` : d ? `Om projektet`")
rep("`Starta första lektionen`,\n                        ]","`Börja här`,\n                        ]")
# kapitel 2
rep("    className: `art`,\n    style:","    className: e > 5 ? `art art-2` : `art`,\n    style:")
rep("Math.floor(e / 3) * 100","Math.floor((e % 6) / 3) * 100")
rep("Y.jsx(d5, { index: e.lesson })","Y.jsx(d5, { index: e.lesson > 4 ? e.lesson + 1 : e.lesson })")
rep("Y.jsx(d5, { index: a })","Y.jsx(d5, { index: a > 4 ? a + 1 : a })")
rep("Y.jsx(d5, { index: n })","Y.jsx(d5, { index: n > 4 ? n + 1 : n })")
rep("[`Lektion `, e.lesson + 1, ` av `, mx.length]","[`Lektion `, (e.lesson % 5) + 1, ` av 5`]")
rep("/^#lektion-([1-5])$/","/^#lektion-(10|[1-9])$/")
rep("i === `#sammanfattning` && e.done.length === 5","i === `#sammanfattning` && (full(e.done, 0) || full(e.done, 1))")
rep("Y.jsx(v5, { start: h })","Y.jsx(v5, { start: h, done: e.done })")
rep("function v5({ start: e }) {","function v5({ start: e, done: K }) {\n  let F = [0, 1].filter((t) => full(K, t)), two = F.length > 1;")
rep("children: `5 av 5 lektioner klara`","children: (two ? `10 av 10` : `5 av 5`) + ` lektioner klara`")
rep("`Du har klarat hela kapitlet!`","two ? `Du har klarat allt!` : `Du har klarat hela kapitlet!`")
rep("Här är dina fem råd från Trygg med mobilen.`","Här är dina ` + (two ? `tio` : `fem`) + ` råd.`")
rep("className: `print-title`, children: `Trygg med mobilen`","className: `print-title`, children: F.map((e) => CH[e].title).join(` och `)")
rep("` Skriv ut dina fem råd`","` Skriv ut dina ` + (two ? `tio` : `fem`) + ` råd`")
rep("children: mx.map((t, n) =>\n              Y.jsxs(","children: mx.map((t, n) =>\n              F.includes(chap(n)) && Y.jsxs(")
rep("[`Öva på lektion `, n + 1, ` igen `","[`Öva på lektionen igen `")
rep("`Lektion `, e + 1, ` klar`","`Kapitel `, chap(e) + 1, ` · Lektion `, (e % 5) + 1, ` klar`")
rep("[i.length, ` av 5 klara `, Y.jsx(f5, { count: i.length, total: 5 })]","[i.filter((t) => chap(t) === chap(e)).length, ` av 5 klara `, Y.jsx(f5, { count: i.filter((t) => chap(t) === chap(e)).length, total: 5 })]")
rep("children: [`Till lektion `, a + 1, Y.jsx(m6, {})] }),","children: [chap(a) === chap(e) ? `Till lektion ` + ((a % 5) + 1) : `Till kapitel ` + (chap(a) + 1), Y.jsx(m6, {})] }),\n          a !== void 0 && full(i, chap(e)) && Y.jsx(`a`, { className: `repeat`, href: `#sammanfattning`, children: `Se dina råd` }),")
rep("`Lektion ` + (i + 1) + ` · `","`Lektion ` + ((i % 5) + 1) + ` · `")
rep("[Y.jsx(v6, {}), ` Kapitel 1`]","[Y.jsx(v6, {}), ` Kapitel ` + (chap(i ?? 0) + 1)]")
rep("Y.jsx(`h1`, { id: `chapter`, children: `Trygg med mobilen` })","Y.jsx(`h1`, { id: `chapter`, children: CH[chap(i ?? 0)].title })")
rep("`Du har klarat alla fem lektioner. Repetera när du vill eller skriv ut dina fem råd.`","`Du har klarat alla tio lektioner. Öva igen när du vill, eller skriv ut dina råd.`")
rep("`Öva på sms, samtal och länkar i en mobil där allt är på låtsas.`,\n","CH[0].text,\n",app.count("`Öva på sms, samtal och länkar i en mobil där allt är på låtsas.`,\n"))
rep("Y.jsx(`span`, { children: s }), mx[i].title]","Y.jsx(`span`, { children: s }), mx[i].title]")
i=app.index("Y.jsxs(`section`, {\n        className: `lessons`"); j=app.index("Y.jsxs(`p`, {\n        className: `reassure`")
q=app[i:j].rstrip().rstrip(',')
def rq(a,b):
    global q
    assert q.count(a)==1,(q.count(a),a); q=q.replace(a,b)
rq("className: `lessons`","id: `kapitel-` + (K + 1),\n        className: `lessons`")
rq('"aria-labelledby": `lessons-title`','"aria-labelledby": `lessons-title-` + K')
rq("Y.jsx(`h2`, { id: `lessons-title`, children: `Dina lektioner` })","Y.jsxs(`h2`, { id: `lessons-title-` + K, children: [Y.jsx(`small`, { children: `Kapitel ` + (K + 1) }), CH[K].title] })")
rq("[n.length, ` av 5 klara `, Y.jsx(f5, { count: n.length, total: mx.length })]","[n.filter((e) => chap(e) === K).length, ` av 5 klara `, Y.jsx(f5, { count: n.filter((e) => chap(e) === K).length, total: 5 })]")
rq("children: mx.map((e, a) => {","children: mx.map((e, a) => {\n              if (chap(a) !== K) return null;")
rq("s ? Y.jsx(C6, {}) : a + 1 }","s ? Y.jsx(C6, {}) : (a % 5) + 1 }")
rq("[`Lektion `, a + 1, `. `]","[`Lektion `, (a % 5) + 1, `. `]")
app=app[:i]+"[0, 1].map((K) => "+q.replace("Y.jsxs(`section`, {","Y.jsxs(`section`, {\n        key: K,",1).replace("key: K,","",1)[:-1]+", `k` + K)),\n      "+app[j:]
# lugn lektion
rep("n ? `Dölj ledtråd` : `Visa ledtråd`","n ? `Dölj` : `Ledtråd`")
rep("”Hjälp mig välja” eller ”Visa ledtråd”","”Hjälp mig välja” eller ”Ledtråd”")
rep("Y.jsx(f6, { size: 20 }), ` Alla lektioner`","Y.jsx(f6, { size: 20 }), Y.jsxs(`span`, { children: [Y.jsx(`i`, { className: `nav-back`, children: `Alla ` }), Y.jsx(`span`, { children: `lektioner` })] })")
i=app.index("Y.jsx(IntroAgain, {}),"); app=app[:i]+"Y.jsx(HelpTools, { size: e, setSize: t }),\n              "+app[i:]
rep("children: [Y.jsx(y8, { size: 18 }), `Börja om`],\n          }),","children: [Y.jsx(y8, { size: 18 }), `Börja om`],\n          }),\n          Y.jsx(HelpButton, {}),")
rep("                          `Steg `,\n                          e.step + 1,","                          Y.jsx(`span`, { className: `task-name`, \"aria-hidden\": !0, children: a.title }),\n                          Y.jsxs(`span`, { className: `task-step`, children: [`Steg `, e.step + 1, ` av `, a.tasks.length] }),")
rep("                          ` av `,\n                          a.tasks.length,\n                          Y.jsx(f5","                          Y.jsx(f5")
rep("(t < 0 || (n > window.innerHeight && t > 30 && window.innerWidth <= 800)) && e.scrollIntoView({ block: `start` });","window.innerWidth <= 800 ? window.scrollTo(0, Math.max(0, Math.min(n + window.scrollY - window.innerHeight + 6, t + window.scrollY))) : t < 0 && e.scrollIntoView({ block: `start` });")
rep("`Aa ändrar textstorleken. Med högtalaren kan du lyssna på det som visas, om din enhet stöder det. Tryck igen efter varje steg.`","`Här uppe ändrar du textstorleken. I lektionerna kan Karin läsa för dig. På startsidan kan du trycka på Lyssna för att höra det som visas, om din enhet stöder det.`")
open('/tmp/app2.js','w').write(app)
new=head+app
c=open(css).read()+open(here+'/lektioner.css').read()
h=lambda t:hashlib.sha256(t.encode()).hexdigest()[:8]
nj,nc='index-'+h(new)+'.js','index-'+h(c)+'.css'
ix=open(out+'/index.html').read().replace(os.path.basename(js),nj).replace(os.path.basename(css),nc)
os.remove(js);os.remove(css)
open(out+'/assets/'+nj,'w').write(new);open(out+'/assets/'+nc,'w').write(c);open(out+'/index.html','w').write(ix)
print(nj,nc)
