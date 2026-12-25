TXT=set()
import http.server,threading,sys,json,os
from playwright.sync_api import sync_playwright
from PIL import Image
D=sys.argv[1]
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=D,**k)
    def log_message(s,*a): pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start();U=f'http://127.0.0.1:{srv.server_port}/'
errs=[];axe=open('axe.min.js').read();bad=set();small=set()
os.system('rm -f shots/*.png')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def new(l,w=390,h=844,size=0,store=None):
        pg=b.new_context(viewport={'width':w,'height':h},locale='sv-SE',reduced_motion='reduce').new_page(); pg.set_default_timeout(3000)
        pg.add_init_script("new MutationObserver(()=>document.querySelectorAll('.task h2,#hint p,.phone .answer p').forEach(e=>{const b=e.querySelector('strong'),t=e.innerText;for(const x of b?[b.innerText,t.slice(b.innerText.length).trim()]:[t])(window._t??=new Set).has(x)||(_t.add(x),console.debug('TXT:'+x))})).observe(document,{childList:true,subtree:true,characterData:true})"); pg.on('console',lambda m:m.text.startswith('TXT:') and TXT.add(m.text[4:].strip())); pg.on('pageerror',lambda e:errs.append(str(e))); pg.on('console',lambda m:m.type=='error' and errs.append(m.text)); pg.on('response',lambda r:r.status>=400 and errs.append(r.url))
        pg.add_init_script("if(!localStorage.getItem('digital-vardag-1'))localStorage.setItem('digital-vardag-1',%s)"%json.dumps(json.dumps(store or {'size':size,'done':[],'sessions':{}})))
        pg.goto(U+f'index.html#lektion-{l}'); pg.L=l; pg.shots=None; return pg
    def T(pg,n,where='.phone'): 
        pg.locator(where).get_by_role('button',name=n,exact=n in ('Ja','Nej')).first.click(); pg.wait_for_timeout(410); chk(pg)
    def chk(pg):
        if pg.shots is None: return
        pg.mouse.move(1,1); pg.wait_for_timeout(260); f=f'shots/{pg.tag}-{len(pg.shots):02}.png'; pg.screenshot(path=f); pg.shots.append(f)
        r=pg.evaluate("({ov:document.documentElement.scrollWidth-innerWidth,clip:[...document.querySelectorAll('.phone *')].filter(e=>e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!='inline'&&e.clientWidth).map(e=>e.className+'').filter(c=>typeof c=='string'&&!c.includes('sr-')&&!c.includes('word')).slice(0,3),s:[...document.querySelectorAll('.phone button')].filter(e=>e.getBoundingClientRect().height<43.5&&!e.classList.contains('word')).map(e=>e.innerText)})")
        if r['ov']>0 or r['clip']: bad.add((pg.tag,pg.locator('.phone-view').get_attribute('class') if pg.locator('.phone-view').count() else 'slut',str(r['clip']),r['ov']))
        small.update(r['s'])
        if pg.tag.startswith('m'):
            pg.evaluate(axe); v=pg.evaluate("axe.run({runOnly:['wcag2a','wcag2aa','wcag21aa','wcag22aa']})")['violations']
            for x in v: bad.add((pg.tag,len(pg.shots)-1,x['id'],str(x['nodes'][0]['target'])))
    def judge(pg,right=True):
        y0=pg.locator('.phone').bounding_box()['y']; n=int(pg.locator('.message-date').inner_text().split(' av ')[1]); seq=[]
        for i in range(n):
            before=pg.locator('.case').inner_text(); pg.locator('.two button').nth(0).click(); pg.wait_for_timeout(410); chk(pg)
            ok=pg.locator('.answer.is-good').count()==1; abs(pg.locator('.phone').bounding_box()['y']-y0)>1 and pg.viewport_size['width']==390 and bad.add(('hopp',pg.L)); seq.append(ok); t=pg.locator('.answer strong').inner_text(); assert (t=='Rätt!')==ok and (t=='Inte den här gången')==(not ok); assert pg.locator('.result .ok').count()==1 and pg.locator('.result .miss').count()==(0 if ok else 1)
            T(pg,'Se hur' if i==n-1 else 'Nästa') 
        assert pg.locator('.finish h1').count()==1; return n,sum(seq)
    op=lambda pg:(pg.locator('.notification').click(),pg.wait_for_timeout(410),chk(pg))
    paths={
     1:[['Kollar själv','Gå vidare',*(x:=['Betala','inom 30','Gå vidare'])],['tallpost-avgift','Betala 19','Gå vidare',*x],['Trycker på länken','Stäng sidan','Gå vidare',*x],['Trycker på länken','Hem','Gå vidare',*x],['Raderar','Gå vidare','Ditt paket','tallpost-avgift',*x[:1],'Gå vidare'],['Frågar','Gå vidare',*x],['Tallpost','Hem','Kontakter','Tallpost','Ring Tallpost','Lägg på','Meddelanden','Tallpost',*x],['Tallpost','Hem','Webbläsare','Tallpost','Mina leveranser','Hem','Meddelanden','Tallpost',*x]],
     2:[(y:=['Kontakter','Siv Lind','Ring Siv','Lägg på']) and ['Ringer Siv','Gå vidare',*y],['Svarar och','Gå vidare',*y],['Tittar på numret','Gå vidare','Ring avsändaren','Hem',*y],['Frågar','Gå vidare',*y],['Siv','Gå vidare','Hem','Kontakter','Tallpost','Ring Tallpost','Lägg på',*y]],
     3:[(z:=['Webbläsare','Tallpost','Mina leveranser','Gå vidare']) and ['Går till','Gå vidare',*z],['Trycker på länken','Lämna portkod','Gå vidare',*z],['Boka leverans','Stäng sidan','Gå vidare',*z],['Tittar på adressen','Gå vidare','Hem',*z],['Raderar','Gå vidare','Kontakter','Tallpost','Ring Tallpost','Lägg på'],['Går till','Gå vidare','Webbläsare','Fjällel','Mina fakturor','Bakåt','Bakåt','Tallpost','Mina leveranser','Gå vidare']],
     4:[['Svara','Lägg på','Mitt ID','Visa detaljer','Avvisar','Gå vidare'],['Svara','Öppna Mitt ID','Visa detaljer','Skriver under','Gå vidare'],['Avböj','Mitt ID','Visa detaljer','Avvisar','Gå vidare']],
     5:[['Kollar själv','Gå vidare','Webbläsare','Fjällel','Mina fakturor','Gå vidare'],['Trycker på länken','Begär återbetalning','Gå vidare','Kontakter','Fjällel','Ring Fjällel','Lägg på'],['Raderar','Gå vidare','Webbläsare','Fjällel','Mina fakturor','Gå vidare'],['Frågar','Gå vidare','Kontakter','Fjällel','Ring Fjällel','Lägg på']]}
    for l,P in paths.items():
        for i,path in enumerate(P):
            pg=new(l)
            if i<2: pg.tag=f'm{l}{i}'; pg.shots=[]; pg.evaluate("document.querySelector('.task').scrollIntoView()"); chk(pg)
            if l!=4: op(pg)
            for s in path:
                try: T(pg,s)
                except Exception as e: print('STOPP',l,path,s,pg.locator('.phone').inner_text()[:300]); raise
            r=judge(pg)
        print('lektion',l,len(P),'vägar ok, fall',r)
    # ledtrådar leder hela vägen till övningsfallen
    for l in range(1,6):
        pg=new(l); n=0; pg.wait_for_timeout(1100)
        while pg.locator('.s-judge').count()==0 and n<30:
            n+=1; pg.wait_for_timeout(420)
            if pg.locator('[aria-expanded=false].hint:visible').count(): pg.locator('.hint').click()
            g=pg.locator('[data-guided]')
            if g.count(): g.first.click()
            else:
                c=pg.locator('.phone .list button, .phone .two button, .phone .word[aria-pressed=false], .phone .phone-btn, .phone .phone-btn.reject'); 
                (pg.locator('.phone .word[aria-pressed=false]').first if pg.locator('.word').count() and not pg.locator('.phone .phone-btn').count() else (pg.locator('.reject') if pg.locator('.reject').count() else c.last)).click()
        print('ledtrådar',l,n,'steg'); assert n<30
    # hjälp mig välja
    pg=new(5); op(pg); pg.tag='mh'; pg.shots=[]; T(pg,'Hjälp mig'); T(pg,'Ja'); T(pg,'Ja'); assert 'Varningssignal' in pg.locator('.advice').inner_text(); T(pg,'Kollar själv'); T(pg,'Gå vidare'); T(pg,'Webbläsare');T(pg,'Fjällel');T(pg,'Mina fakturor');T(pg,'Gå vidare')
    for i in range(5):
        T(pg,'Hjälp mig'); 
        c=pg.locator('.case').inner_text(); ans=('Nej' if 'påminner' in c else 'Ja') if 'fjallel' not in c else 'Nej'
        while pg.locator('.yesno').count(): T(pg,ans)
        fine=pg.locator('.advice.fine').count(); pg.locator('.two button').nth(0 if fine else 1).click(); pg.wait_for_timeout(410); chk(pg); assert pg.locator('.answer strong').inner_text()=='Rätt!',c
        T(pg,'Se hur' if i==4 else 'Nästa')
    assert '5 av 5 rätt' in pg.locator('.outcome').inner_text(); print('hjälpen leder rätt i alla fem fall')
    # största text, liten telefon + dator
    for tag,w,h,sz in [('x',360,740,2),('d',1280,860,0)]:
        for l,P in paths.items():
            pg=new(l,w,h,sz); pg.tag=f'{tag}{l}'; pg.shots=[]; l!=4 and op(pg)
            for s in P[0 if l!=4 else 1]: T(pg,s)
            judge(pg)
    # gammal sparad session
    pg=new(2,store={'size':0,'done':[0],'last':1,'sessions':{'1':{'lesson':1,'step':3,'screen':'contact','history':[],'read':True,'signs':[],'contact':1,'site':0,'order':[],'finished':False}}}); op(pg); print('gammal session ok')
    # dubbeltryck
    pg=new(1); op(pg); pg.locator('.phone').get_by_role('button',name='Raderar').dblclick(); pg.wait_for_timeout(300); assert pg.locator('.answer strong').inner_text()=='Tryggt val'; print('dubbeltryck ok')
    # tangentbord
    pg=new(4)
    def key(txt):
        for _ in range(25):
            pg.keyboard.press('Tab')
            if txt in (pg.evaluate("document.activeElement.innerText")or''): return pg.keyboard.press('Enter')
        raise Exception(txt)
    for t in ['Svara','Lägg på','Mitt ID','Visa detaljer','Avvisar','Gå vidare','Godkänner','Nästa']: key(t); pg.wait_for_timeout(420)
    print('tangentbord ok'); print('problem',*sorted(map(str,bad)),sep='\n '); print('små',small); print('fel',set(errs)); b.close()
def ark(name,f,n):
    im=[Image.open(x).convert('RGB') for x in f];W,H=im[0].size;r=-(-len(im)//n);o=Image.new('RGB',(n*(W+8),r*(H+8)),'#777')
    for i,x in enumerate(im):o.paste(x,((i%n)*(W+8),(i//n)*(H+8)))
    o.save(name)
import glob
for l in [1,2,3,4,5,'h']: ark(f'shots/A{l}.png',sorted(glob.glob(f'shots/m{l}*-*.png')),9)

import json
print('texter',len(TXT),'utan röst',sorted(t for t in TXT if t not in json.load(open('voice.json'))))
