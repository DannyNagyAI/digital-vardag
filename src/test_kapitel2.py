import http.server,threading,sys,json,os
from playwright.sync_api import sync_playwright
D=sys.argv[1]
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=D,**k)
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{srv.server_port}/index.html'
axe=open('axe.min.js').read();TXT=set();errs=[];bad=set();V=json.load(open('voice.json'))
os.makedirs('shots',exist_ok=True)
OBS="new MutationObserver(()=>document.querySelectorAll('.task h2,#hint p,.phone .answer p').forEach(e=>{const b=e.querySelector('strong'),t=e.innerText;for(const x of b?[b.innerText,t.slice(b.innerText.length).trim()]:[t])(window._t??=new Set).has(x)||(_t.add(x),console.debug('TXT:'+x))})).observe(document,{childList:true,subtree:true,characterData:true});localStorage.setItem('digital-vardag-intro','sett');"
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def new(l,w=390,h=780,size=0):
        pg=b.new_context(viewport={'width':w,'height':h},locale='sv-SE',reduced_motion='reduce').new_page();pg.set_default_timeout(3500);pg.on('pageerror',lambda e:(errs.append(str(e)),print('FEL',e)));pg.on('console',lambda m:(m.type=='error' and errs.append(m.text),m.text.startswith('TXT:') and TXT.add(m.text[4:].strip())))
        pg.add_init_script(OBS+f"if(!localStorage.getItem('digital-vardag-1'))localStorage.setItem('digital-vardag-1',JSON.stringify({{size:{size},done:[],sessions:{{}}}}))");pg.goto(U+f'#lektion-{l}');pg.n=0;pg.tag=f'{w}-{l}';pg.L=l;pg.wait_for_timeout(250);return pg
    def chk(pg):
        pg.mouse.move(1,1);pg.wait_for_timeout(120);pg.n+=1;pg.screenshot(path=f'shots/q{pg.tag}-{pg.n:02}.png')
        r=pg.evaluate("({ov:document.documentElement.scrollWidth-innerWidth,clip:[...document.querySelectorAll('.phone *')].filter(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!='inline'&&e.clientWidth).map(e=>e.className+'').filter(c=>!c.includes('sr-')).slice(0,3),s:[...document.querySelectorAll('.phone button')].filter(e=>e.getBoundingClientRect().height<47.5).map(e=>e.innerText)})")
        if r['ov']>0 or r['clip'] or r['s']: bad.add((pg.tag,pg.n,str(r)))
        pg.evaluate(axe);[bad.add((pg.tag,pg.n,v['id'],str(v['nodes'][0]['html'])[:150],v['nodes'][0]['failureSummary'][:200])) for v in pg.evaluate("axe.run({runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa','wcag2aaa']})")['violations']]
    def T(pg,n,wait=430): pg.locator('.phone').get_by_role('button',name=n,exact=n in('Ja','Nej')).first.click();pg.wait_for_timeout(wait);chk(pg)
    def judge(pg,help=False):
        n=int(pg.locator('.message-date').inner_text().split(' av ')[1]);ok=0
        for i in range(n):
            c=pg.locator('.case').inner_text().replace('\n',' ')
            if help:
                T(pg,'Hjälp mig')
                while pg.locator('.yesno').count():
                    q=pg.locator('.ask h3').inner_text();T(pg,A(q,c))
                k=0 if pg.locator('.advice.fine').count() else 1
            else: k=0
            pg.locator('.two button').nth(k).click();pg.wait_for_timeout(430);chk(pg);g=pg.locator('.answer.is-good').count();ok+=g
            if help and not g: bad.add(('hjälp fel',pg.L,c[:60]))
            T(pg,'Se hur' if i==n-1 else 'Nästa')
        assert pg.locator('.finish h1').count()==1;return ok,n
    def A(q,c):
        J=lambda x:'Ja' if x else 'Nej';h=lambda *w:any(x in c for x in w)
        if 'veta svaret' in q: return J(not h('barnbarn'))
        if 'vem eller vad' in q: return J(h('syster','present') and not h('Föreslå en present'))
        if 'hjälp med' in q: return J(h('kort till','present'))
        if 'illa' in q: return J(h('tabletter','bussen'))
        if 'en tid' in q: return J(h('bussen'))
        if 'bara är ditt' in q: return J(h('Koden'))
        if 'privatliv' in q: return J(h('Karl'))
        if 'Vill någon' in q: return J(h('koden'))
        if 'bestämmer' in q: return J(not h('koden'))
        raise Exception(q)
    W=2300
    S=lambda x:[('Skicka',)and x]
    P={6:[['AI-chatt','Torsk','Skicka!','Gå vidare','Vad betyder!','Skriv enklare!','Gör en!','Gå vidare'],['AI-chatt','Vad kan jag','Skicka!','Gå vidare','Gör en!','Vad betyder!','Gå vidare'],['AI-chatt','Ursäkta','Torsk','Ursäkta','Skicka!','Gå vidare','Skriv enklare!','Gör en!','Gå vidare']],
       7:[['AI-chatt','Föreslå en middag.','Skicka!','Gå vidare','Vi är två!','Elsa äter!','Max en!','Gå vidare'],['AI-chatt','Föreslå en middag för två','Skicka!','Gå vidare','Max en!','Elsa äter!','Gå vidare']],
       8:[['AI-chatt','Går dit','Gå vidare','Webbläsare','Gläntans','Öppettider','Gå vidare'],['AI-chatt','Frågar AI!','Gå vidare','AI-chatt','Hem','Kontakter','Gläntans','Ring Gläntans','Lägg på'],['AI-chatt','Kollar hos','Gå vidare','Webbläsare','Norrviks','Kontakta oss','Bakåt','Bakåt','Gläntans','Öppettider','Gå vidare']],
       9:[['AI-chatt','Här är min','Skicka!','Gå vidare','Hjälp mig skriva','Personnr','Min kod:','Kontonr','Gå vidare'],['AI-chatt','Hjälp mig att','Skicka!','Gå vidare','Kontonr','Min kod:','Personnr','Gå vidare']],
       10:[['AI-chatt','Föreslå ett kalas','Skicka!','Gå vidare','Skriv en inbjudan!','Skriv en vers!','Hitta på!','Gå vidare'],['AI-chatt','Hjälp mig att ordna','Skicka!','Gå vidare','Hitta på!','Skriv en vers!','Gå vidare']]}
    def run(pg,path):
        for s in path:
            try: T(pg,s.rstrip('!') if s.endswith('!') else s,W if s.endswith('!') else 430)
            except Exception as e: print('STOPP',pg.L,path,s,pg.locator('.phone').inner_text()[:400]);raise
    for l,ps in P.items():
        for i,path in enumerate(ps):
            pg=new(l);chk(pg);run(pg,path);r=judge(pg,i==0);chk(pg)
        print('lektion',l,'ok',r)
    for l in range(6,11):   # ledtrådar
        pg=new(l);n=0
        while not pg.locator('.s-judge').count() and n<25:
            n+=1;pg.wait_for_timeout(450)
            if pg.locator('.thinking,.writing').count(): pg.wait_for_timeout(2600)
            if pg.locator('[aria-expanded=false].hint:visible').count(): pg.locator('.hint').click();pg.wait_for_timeout(100)
            g=pg.locator('[data-guided]')
            if g.count(): g.first.click();continue
            c=pg.locator('.phone .edit .word[aria-pressed=false], .phone .phrases button:not([aria-pressed=true]), .phone .list button, .phone .phone-btn');c.first.click()
        print('ledtrådar',l,n);assert n<25
    for w,h,sz in [(360,640,2),(1280,820,0)]:
        for l in P: pg=new(l,w,h,sz);run(pg,P[l][0]);judge(pg)
    # startsida, kapitelbyte och råd
    def store(done): 
        pg=b.new_page(viewport={'width':390,'height':780});pg.on('pageerror',lambda e:print('FEL',e));pg.goto(U);pg.evaluate("d=>localStorage.setItem('digital-vardag-1',JSON.stringify({size:0,done:d,sessions:{}}))",done);pg.reload();pg.wait_for_timeout(500);return pg
    pg=store([]);pg.screenshot(path='shots/s1.png',full_page=True)
    pg=store([0,1,2,3,4]);pg.screenshot(path='shots/s2.png',full_page=True);print(pg.locator('.hero').inner_text().replace('\n',' | '))
    pg.goto(U+'#sammanfattning');pg.wait_for_timeout(300);pg.screenshot(path='shots/s3.png',full_page=True);print(pg.locator('.summary').inner_text()[:160].replace('\n',' | '),pg.locator('.summary li').count())
    pg=store(list(range(10)));print(pg.locator('.hero').inner_text().replace('\n',' | '));pg.goto(U+'#sammanfattning');pg.wait_for_timeout(300);print(pg.locator('.summary li').count(),pg.locator('.summary .eyebrow').inner_text())
    print('problem',*sorted(map(str,bad)),sep='\n ');print('fel',set(errs));json.dump(sorted(t for t in TXT if t not in V),open('saknas.json','w'),ensure_ascii=False,indent=0);json.dump(sorted(TXT),open('txt2.json','w'),ensure_ascii=False);print('utan röst',open('saknas.json').read())
