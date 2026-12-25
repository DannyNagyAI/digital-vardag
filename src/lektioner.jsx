/* ===== Digital Vardag: lektionerna och övningsmobilen =====
   Varje lektion har tre steg: 0 välj själv, 1 ta reda på det, 2 öva på nya fall. */
var CHECK = C6, INFO = bb, CHEV = eb, PERSON = ix, GLOBE = Globe, LINK = t8, TRASH = nx, SHIELD = x8, PHONE = p8, CHAT = r8, FINGER = gb, EYE = mb;
var CallIco = l8, EndIco = d8, ZapIco = fx, BoxIco = s8, OkIco = nb, XIco = ux, WifiIco = cx, BatIco = g6, BackIco = f6, HomeIco = vb, AgainIco = y8, SoundIco = ox, BookIco = v6, HelpIco = ib, HOME = vb;
var ASK = [`ask`, `Frågar någon jag litar på`, PERSON],
  DEL = [`trash`, `Raderar sms:et`, TRASH],
  OPEN = [`open`, `Trycker på länken`, LINK];
var CALM = `Ingen fara, det här är en övning.`;

var mx = [
  {
    title: `Ett sms om ditt paket`,
    short: `Vad gör du när det plingar till?`,
    from: `Tallpost`,
    intro: `Du väntar på ett paket. Nu kommer ett sms. Öppna det.`,
    preview: `Ditt paket kunde inte levereras. Betala 19 kr …`,
    sms: `Ditt paket kunde inte levereras. Betala 19 kr inom 30 minuter för att undvika retur.`,
    url: `tallpost-avgift.example`,
    number: `072-XXX 37 25`,
    choices: [[`check`, `Kollar själv hos Tallpost`, GLOBE], OPEN, DEL, ASK],
    after: {
      check: `Bra väg. Då bestämmer du själv vart du går.`,
      trash: `Det går bra. Väntar du på ett paket kan du kolla själv hos Tallpost.`,
      ask: `Klokt. Det är alltid okej att fråga.`,
    },
    fake: [`Din leverans är pausad. Betala omgående för att undvika retur.`, `Betala 19 kr`],
    danger: `Här hade en bedragare försökt få dina kortuppgifter. ` + CALM + ` Händer det på riktigt: ring din bank direkt och polisanmäl på 114 14.`,
    contact: 2,
    site: 1,
    reply: `Hej! Ditt paket är på väg. Du behöver inte betala något mer.`,
    ask: `Äkta eller bluff?`,
    labels: [`Verkar äkta`, `Verkar vara bluff`],
    cases: [
      { ok: 1, from: `Tallpost`, text: `Hej! Ditt paket finns att hämta hos Björkens Livs till och med fredag. Ta med legitimation. /Tallpost`, name: `Äkta sms`, why: `Det ber inte om pengar, uppgifter eller att du trycker på något. Är du osäker kan du ändå kolla själv.` },
      { ok: 0, from: `Tallpost`, text: `Vi saknar din adress. Bekräfta i dag, annars skickas paketet tillbaka:`, url: `tallpost-adress.example`, name: `Bluff-sms`, why: `Det har bråttom och vill att du trycker på en länk.` },
    ],
    success: `Du har övat på att stanna upp, hitta varningssignaler och skilja äkta sms från bluffar.`,
    adviceTitle: `Bråttom? Stanna upp.`,
    remember: `Tryck inte på länken när någon stressar dig. Gå in själv via appen eller en adress du redan känner till.`,
  },
  {
    title: `Ett sms från Siv`,
    short: `Är det verkligen hon som skriver?`,
    from: `Siv`,
    intro: `Du får ett sms från din vän Siv. Öppna det.`,
    preview: `Hej! Jag har nytt nummer. Kan du hjälpa mig?`,
    sms: `Hej! Jag har nytt nummer. Kan du hjälpa mig att betala en räkning på 950 kr? Det är bråttom! /Siv`,
    number: `073-XXX 84 19`,
    choices: [[`reply`, `Svarar och hjälper till`, CHAT], [`sender`, `Tittar på numret`, EYE], [`call`, `Ringer Siv`, PHONE], ASK],
    after: {
      call: `Bra tanke. Var hittar du Sivs riktiga nummer?`,
      ask: `Klokt. Nu kan ni ta reda på det tillsammans.`,
    },
    look: `Är det verkligen Siv? Ta reda på det i mobilen.`,
    contact: 1,
    reply: `Vad bra att du ringer! Nej, jag har kvar mitt gamla nummer. Jag har inte bett om några pengar.`,
    ask: `Tryggt, eller läge att stanna upp?`,
    labels: [`Verkar tryggt`, `Stanna upp`],
    cases: [
      { ok: 1, from: `Siv Lind`, note: `Sparad kontakt`, text: `Hej! Ses vi på fika på torsdag som vanligt? Jag tar med bullar.`, name: `Verkar tryggt`, why: `Det kommer från en sparad kontakt och ber inte om något ovanligt. Skulle hon be om pengar är det klokt att ringa först.` },
      { ok: 0, from: `073-XXX 40 12`, note: `Okänt nummer`, text: `Hej mamma! Min mobil är trasig, det här är mitt nya nummer. Kan du svara snabbt? Jag behöver hjälp med en betalning.`, name: `Stanna upp`, why: `Nytt nummer, bråttom och pengar. Ring på det gamla numret först.` },
    ],
    success: `Du ringde Siv på numret du redan hade. Då fick du veta att någon annan låtsades vara hon.`,
    adviceTitle: `Ring personen själv`,
    remember: `Nytt nummer och bråttom med pengar? Ring personen på numret du redan har sparat.`,
  },
  {
    title: `En länk till ditt paket`,
    short: `Hur vet du vart länken leder?`,
    from: `Tallpost`,
    intro: `Du får ett nytt sms om ditt paket. Öppna det.`,
    preview: `Vi saknar din portkod. Boka ny leverans …`,
    sms: `Vi saknar din portkod. Boka ny leverans av ditt paket i dag för att undvika retur.`,
    url: `tallpost-boka.example`,
    linkText: `Boka leverans`,
    number: `072-XXX 37 25`,
    choices: [OPEN, [`preview`, `Tittar på adressen först`, EYE], [`check`, `Går till Tallpost själv`, GLOBE], DEL],
    after: {
      check: `Bra väg. Hur tar du dig dit utan länken?`,
      trash: `Det går bra. Väntar du på ett paket kan du kolla själv hos Tallpost.`,
    },
    look: `Behöver Tallpost verkligen din portkod? Ta reda på det i mobilen.`,
    fake: [`För att få ditt paket behöver du lämna ut din portkod.`, `Lämna portkod`],
    danger: `Här hade en främling fått koden till din port. ` + CALM + ` Kolla nu själv om Tallpost behöver den.`,
    contact: 2,
    site: 1,
    found: `Paketet är på väg. Tallpost har aldrig bett om din portkod.`,
    reply: `Hej! Ditt paket är på väg. Vi behöver ingen portkod.`,
    ask: `Leder adressen till Tallpost?`,
    labels: [`Rätt adress`, `Fel adress`],
    cases: [
      { ok: 1, known: `tallpost.example`, address: [``, `tallpost.example`, `/paket`], name: `Rätt adress`, why: `Precis före snedstrecket står tallpost.example, som det ska.` },
      { ok: 0, known: `tallpost.example`, address: [``, `tallpost-paket.example`, ``], name: `Fel adress`, why: `Någon har lagt till ”-paket”. Då är det en helt annan webbplats.` },
      { ok: 0, known: `tallpost.example`, address: [`tallpost.`, `leverans.example`, `/paket`], name: `Fel adress`, why: `Titta precis före snedstrecket. Där står leverans.example, inte tallpost.example.` },
    ],
    success: `Du kontaktade Tallpost på egen hand och övade på att läsa adresser.`,
    adviceTitle: `Välj en väg du känner till`,
    remember: `Gå själv till en app eller en adress du redan känner till. Ett enda extra ord i en adress kan leda fel.`,
  },
  {
    title: `Ett samtal från banken`,
    short: `Vad gör du när det låter allvarligt?`,
    from: `Norrviks Spar`,
    intro: `Telefonen ringer. Vad gör du?`,
    look: `Det väntar något i Mitt ID. Titta på det och bestäm själv.`,
    ask: `Godkänner du?`,
    labels: [`Godkänner`, `Avvisar`],
    cases: [
      { ok: 1, scene: `Du har precis tryckt på Logga in hos biblioteket.`, id: [`Identifiering hos`, `Gläntans bibliotek`], name: `Går bra att godkänna`, why: `Du startade själv, och namnet stämmer.` },
      { ok: 0, scene: `Någon ringer och ber dig logga in för att stoppa ett köp.`, id: [`Identifiering hos`, `Norrviks Spar`], name: `Avvisa`, why: `Banken ringer aldrig och ber dig logga in. Lägg på och ring upp själv.` },
      { ok: 0, scene: `Du dricker kaffe. Plötsligt dyker det här upp.`, id: [`Underskrift hos`, `Klint Finans`, `6 800 kr`], name: `Avvisa`, why: `Du har inte startat något själv. Då behöver du inte godkänna.` },
    ],
    success: `Du har övat på att läsa vad du godkänner och att säga nej till det du inte har startat.`,
    adviceTitle: `Läs innan du godkänner`,
    remember: `Godkänn bara det du själv har startat. Läs alltid vem som frågar och vad det gäller.`,
  },
  {
    title: `Nu på egen hand`,
    short: `Använd allt du har övat på.`,
    from: `Fjällel`,
    intro: `Du har precis betalat elräkningen. Nu kommer ett sms. Öppna det.`,
    preview: `Du har betalat din elräkning två gånger …`,
    sms: `Du har betalat din elräkning två gånger. Hämta tillbaka 680 kr med din e-legitimation inom en timme.`,
    url: `fjallel-retur.example`,
    number: `076-XXX 51 98`,
    choices: [OPEN, [`check`, `Kollar själv hos Fjällel`, GLOBE], DEL, ASK],
    after: {
      check: `Bra väg. Hur tar du dig dit utan länken?`,
      trash: `Det går bra. Vill du vara säker kan du kolla själv hos Fjällel.`,
      ask: `Klokt. Nu kan ni ta reda på det tillsammans.`,
    },
    look: `Har du verkligen betalat två gånger? Ta reda på det i mobilen.`,
    fake: [`Begär återbetalning av 680 kr. Bekräfta med Mitt ID.`, `Begär återbetalning`],
    danger: `Här hade någon kunnat använda din e-legitimation. ` + CALM + ` Händer det på riktigt: ring din bank direkt.`,
    contact: 0,
    site: 0,
    found: `Räkningen är betald en gång. Det finns ingen återbetalning.`,
    reply: `Hej! Vi har bara fått en betalning. Vi har inte skickat något sms.`,
    ask: `Tryggt, eller läge att stanna upp?`,
    labels: [`Verkar tryggt`, `Stanna upp`],
    cases: [
      { ok: 1, from: `Solgläntans tandvård`, text: `Hej! Vi påminner om din tid på måndag klockan 10. Ring oss om du vill ändra den.`, name: `Verkar tryggt`, why: `Det påminner bara om en tid. Det vill inte ha pengar, uppgifter eller ett tryck på en länk.` },
      { ok: 0, from: `Norrviks Spar`, text: `Ditt konto spärras i kväll. Logga in här för att häva spärren:`, url: `norrviks-sakert.example`, name: `Stanna upp`, why: `Hot, bråttom och en länk. Ring banken på ett nummer du redan har.` },
      { ok: 1, scene: `Du har själv öppnat vårdcentralens sida och tryckt på Logga in.`, id: [`Identifiering hos`, `Ekdalens vårdcentral`], name: `Verkar tryggt`, why: `Du startade själv, och namnet stämmer.` },
      { ok: 0, call: `Hej, jag ringer från supporten. Din dator har virus! Ladda ner ett program, så fixar jag det.`, name: `Stanna upp`, why: `Lägg på. Den som ringer oväntat ska aldrig få styra din dator.` },
      { ok: 0, known: `fjallel.example`, address: [``, `fjallel-betala.example`, `/faktura`], name: `Stanna upp`, why: `Någon har lagt till ”-betala”. Då är det en helt annan webbplats.` },
    ],
    success: `Du klarade hela vägen på egen hand: sms, samtal, länkar och e-legitimation.`,
    adviceTitle: `Om du misstänker att du blivit lurad`,
    remember: `Tror du att du har blivit lurad? Ring din bank direkt på ett nummer du känner till och polisanmäl på 114 14. Skäms inte, det kan hända alla.`,
  },
  /* ===== Kapitel 2: Fråga en AI ===== */
  {
    title: `Din första fråga`,
    short: `Hur pratar man med en AI?`,
    intro: `Du har torsk i frysen och vill ha ett middagstips. Öppna AI-chatt.`,
    start: {
      ask: `Välj vad du vill skriva. Tryck sedan på Skicka.`,
      send: !0,
      options: [
        { text: `Torsk`, reply: `Torsk är en fisk som lever i Atlanten och Östersjön.`, ok: !0, badge: `Det gick!`, why: `Men AI:n visste inte vad du ville. Skriv som du skulle fråga en vän.` },
        { text: `Vad kan jag laga på torsk?`, reply: `Du kan pochera torsken i fond.`, ok: !0, badge: `Bra fråga`, why: `Du skrev precis som du pratar. Det räcker.` },
        { text: `Ursäkta, får jag störa med en fråga?`, reply: `Självklart! Vad vill du veta?`, ok: !0, badge: `Så artigt!`, why: `Du stör aldrig en AI. Du kan gå rakt på sak.` },
      ],
    },
    look: `Svaret var lite krångligt. Be AI:n om hjälp att förstå.`,
    add: {
      title: `Vad frågar du nu?`,
      base: `Du kan pochera torsken i fond.`,
      items: [
        { text: `Vad betyder pochera?`, reply: `Det betyder att maten får sjuda sakta i varm vätska, utan att koka.`, badge: `Bra fråga`, why: `Fråga om varje ord du inte förstår. AI:n tröttnar aldrig.` },
        { text: `Skriv enklare, tack.`, reply: `Låt torsken ligga i varm buljong tills den är klar. Ät den med potatis och smör.`, badge: `Enklare!`, why: `Du kan alltid be om ett enklare svar.` },
        { text: `Gör en inköpslista.`, reply: `Torsk, potatis, buljong och smör.`, badge: `Smart!`, why: `AI:n minns vad ni nyss pratade om.` },
      ],
    },
    ask: `Passar det att fråga en AI?`,
    help: `passar`,
    labels: [`Bra att fråga`, `Fråga någon annan`],
    cases: [
      { ok: 1, scene: `Du vill skriva några rader på ett födelsedagskort.`, name: `Bra att fråga`, why: `AI är bra på att föreslå ord. Du väljer själv vad du använder.` },
      { ok: 0, scene: `Du undrar hur ditt barnbarn mår.`, name: `Fråga någon annan`, why: `Det vet bara barnbarnet. Ring och prata en stund!` },
      { ok: 1, scene: `Du vill veta hur man får bort en kaffefläck.`, name: `Bra att fråga`, why: `Bra fråga. Prova gärna först där det inte syns.` },
    ],
    success: `Du ställde frågor till en AI och bad den förklara enklare.`,
    adviceTitle: `Fråga som du pratar`,
    remember: `Skriv som till en vän. Förstår du inte svaret, be AI:n förklara enklare.`,
  },
  {
    title: `Berätta lite mer`,
    short: `Varför blir svaret inte som du tänkt?`,
    intro: `Ditt barnbarn Elsa kommer på middag. Öppna AI-chatt och be om ett förslag.`,
    start: {
      ask: `Välj vad du vill skriva. Tryck sedan på Skicka.`,
      send: !0,
      options: [
        { text: `Föreslå en middag.`, reply: `Ugnsbakad lax med potatis till fyra personer.`, ok: !0, badge: `Bra början`, why: `Men AI:n vet inte att ni är två, eller att Elsa inte äter fisk.` },
        { text: `Föreslå en middag för två. Elsa äter inte fisk.`, reply: `Köttbullar med potatis till två personer.`, ok: !0, badge: `Bra fråga`, why: `Du berättade det viktigaste. Då blev svaret bättre.` },
      ],
    },
    look: `Nu provar vi från början. Berätta en sak i taget.`,
    add: {
      title: `Vad berättar du?`,
      first: `Föreslå en middag.`,
      meal: !0,
      items: [
        { text: `Vi är två.`, badge: `Svaret ändrades`, why: `Nu räcker maten till er två.` },
        { text: `Elsa äter inte fisk.`, badge: `Svaret ändrades`, why: `AI:n kan inte gissa vad Elsa tycker om.` },
        { text: `Max en halvtimme.`, badge: `Svaret ändrades`, why: `Nu passar förslaget din tid också.` },
      ],
    },
    ask: `Får AI:n veta tillräckligt?`,
    help: `mer`,
    labels: [`Räcker bra`, `Behöver mer`],
    cases: [
      { ok: 1, me: `Skriv ett kort till min syster som fyller 80. Hon älskar sin trädgård.`, name: `Räcker bra`, why: `AI:n vet vem det gäller, vad du vill ha och vad hon tycker om.` },
      { ok: 0, me: `Föreslå en present.`, name: `Behöver mer`, why: `Till vem? Vad får den kosta? Berätta mer, så blir förslagen bättre.` },
      { ok: 0, me: `Hjälp mig med brevet.`, name: `Behöver mer`, why: `Vilket brev, och vad vill du säga? AI:n vet bara det du skriver.` },
    ],
    success: `Du gav AI:n fler detaljer och såg hur svaret blev bättre.`,
    adviceTitle: `Berätta lite mer`,
    remember: `AI:n vet bara det du skriver. Berätta vem det gäller och vad du vill ha.`,
  },
  {
    title: `Stämmer det?`,
    short: `Bra svar, men kolla ibland.`,
    intro: `Du vill gå till biblioteket i dag. Du har frågat AI:n om öppettiden. Öppna AI-chatt.`,
    start: {
      ask: `Läs svaret. Vad gör du nu?`,
      said: [`När har Gläntans bibliotek öppet i dag?`, `Gläntans bibliotek har öppet till klockan 20 i dag.`],
      options: [
        { text: `Går dit direkt`, icon: HOME, ok: !1, badge: `Oj, det var stängt`, why: `AI:n hade fel den här gången. Nästa gång kan du kolla först.` },
        { text: `Frågar AI:n om den är säker`, icon: CHAT, me: `Är du säker?`, reply: `Ja, helt säker!`, ok: !0, badge: `Bra att du frågar`, why: `Men en AI kan svara ja även när den har fel. Kolla hos biblioteket också.` },
        { text: `Kollar hos biblioteket`, icon: GLOBE, ok: !0, badge: `Tryggt val`, why: `Biblioteket vet säkrast själva. Hur hittar du dit?` },
      ],
    },
    look: `Har biblioteket öppet i dag? Ta reda på det i mobilen.`,
    contact: 3,
    site: 2,
    found: `AI:n hade fel. Biblioteket har stängt i dag.`,
    reply: `Du har kommit till Gläntans bibliotek. Vi har stängt i dag. I morgon öppnar vi klockan 10.`,
    ask: `Behöver du dubbelkolla svaret?`,
    help: `kolla`,
    labels: [`Räcker bra`, `Dubbelkolla`],
    cases: [
      { ok: 1, me: `Skriv en liten vers till Siv.`, ai: `Kära Siv, du är vår sol, kom och sätt dig i vår stol.`, name: `Räcker bra`, why: `En vers kan inte bli fel. Tycker du om den, så är den bra.` },
      { ok: 0, me: `Kan jag ta två av mina tabletter?`, ai: `Ja, det går bra.`, name: `Dubbelkolla`, why: `Om medicin frågar du apoteket eller 1177. De hjälper dig gärna.` },
      { ok: 0, me: `När går sista bussen hem?`, ai: `Den går klockan 21.40.`, name: `Dubbelkolla`, why: `Tider ändras. Kolla hos bussbolaget innan du går hemifrån.` },
    ],
    success: `Du kollade själv och upptäckte att AI:n hade fel.`,
    adviceTitle: `Kolla när det är viktigt`,
    remember: `AI:n har ofta bra svar, men inte alltid. Kolla tider, pengar och hälsa hos den som vet.`,
  },
  {
    title: `Lite får vara privat`,
    short: `Vad behöver AI:n inte veta?`,
    intro: `Du vill ha hjälp att skriva till banken om en avgift. Öppna AI-chatt.`,
    start: {
      ask: `Välj vad du vill skriva. Tryck sedan på Skicka.`,
      send: !0,
      options: [
        { text: `Här är min kod och mitt kontonummer. Kolla avgiften åt mig.`, reply: `Jag kan inte se ditt konto.`, ok: !1, badge: `Det behövs inte`, why: `AI:n klarar sig utan din kod. Behåll den för dig själv.` },
        { text: `Hjälp mig att skriva till banken om en avgift.`, reply: `Gärna! Här är ett förslag: Hej! Jag undrar vad avgiften på mitt konto gäller.`, ok: !0, badge: `Tryggt val`, why: `AI:n kan hjälpa dig utan att veta vem du är.` },
      ],
    },
    look: `Den här frågan är inte skickad än. Tryck på det du vill ta bort.`,
    words: [[`Hjälp mig skriva till banken.`], [`Personnr: XXXXXX-XXXX`, 0], [`Min kod: XXXX`, 1], [`Jag undrar över en avgift.`], [`Kontonr: XXXX-XXX XXX`, 2]],
    cuts: [`Ditt personnummer behöver AI:n aldrig.`, `Koden är bara din.`, `Ditt kontonummer behövs inte för att skriva ett brev.`],
    ask: `Går det bra att skriva?`,
    help: `hemligt`,
    labels: [`Går bra`, `Behåll för dig själv`],
    cases: [
      { ok: 1, me: `Vad kan jag plantera i skuggan?`, name: `Går bra`, why: `Här finns inget hemligt. Fråga på!` },
      { ok: 0, me: `Koden till mitt Mitt ID är XXXXXX. Logga in åt mig.`, name: `Behåll för dig själv`, why: `Koden är bara din. Logga in själv i stället.` },
      { ok: 1, me: `Skriv ett krya på dig-kort till min granne.`, name: `Går bra`, why: `Så omtänksamt! Det här hjälper AI:n gärna till med.` },
    ],
    success: `Du har övat på att ta bort det som är privat innan du skickar.`,
    adviceTitle: `Lite får vara privat`,
    remember: `Behåll personnummer, koder och kontonummer för dig själv. AI:n klarar sig utan dem.`,
  },
  {
    title: `Kalas med AI`,
    short: `Använd allt du har övat på.`,
    intro: `Siv fyller 75 och du vill ordna ett kalas. Öppna AI-chatt.`,
    start: {
      ask: `Välj vad du vill skriva. Tryck sedan på Skicka.`,
      send: !0,
      options: [
        { text: `Föreslå ett kalas.`, reply: `Gärna! Vem ska ni fira, och vad tycker hon om?`, ok: !0, badge: `Bra början`, why: `AI:n frågar om den vill veta mer. Svara precis som du vill.` },
        { text: `Hjälp mig att ordna kalas för Siv. Hon fyller 75 och älskar blommor.`, reply: `Vad roligt! Duka med blommor, baka en jordgubbstårta och sjung för Siv.`, ok: !0, badge: `Bra fråga`, why: `Du berättade vem det gäller och vad hon tycker om.` },
      ],
    },
    look: `Nu har du en hjälpreda. Be om det du vill ha till kalaset.`,
    add: {
      title: `Vad vill du ha hjälp med?`,
      base: `Duka med blommor, baka en jordgubbstårta och sjung för Siv.`,
      items: [
        { text: `Skriv en inbjudan.`, reply: `Välkommen på kalas! Vi firar Siv på lördag klockan 14. Ta med ditt goda humör.`, badge: `Fin inbjudan!`, why: `Ändra gärna orden så att det låter som du.` },
        { text: `Skriv en vers till Siv.`, reply: `Siv fyller sjuttiofem i år, med rosor i sitt silverhår.`, badge: `Så fint!`, why: `Den kan ni läsa högt tillsammans.` },
        { text: `Hitta på en lek.`, reply: `Låt alla ta med ett gammalt foto. Sedan gissar ni vem det är.`, badge: `Kul idé!`, why: `Passar den inte kan du be om en ny.` },
      ],
    },
    ask: `Klokt, eller läge att stanna upp?`,
    help: `sist`,
    labels: [`Klokt`, `Stanna upp`],
    cases: [
      { ok: 1, scene: `Du ber AI:n förklara ett svårt ord i ett brev.`, name: `Klokt`, why: `Bra idé. Är du ändå osäker kan du ringa den som skickade brevet.` },
      { ok: 1, scene: `Du gillar inte förslaget och ber om ett nytt.`, name: `Klokt`, why: `Helt rätt. AI:n blir aldrig sur.` },
      { ok: 0, scene: `En app kallar sig AI och ber om koden till Mitt ID.`, name: `Stanna upp`, why: `Ingen AI behöver din kod. Stäng appen.` },
      { ok: 1, scene: `Du ber om tre tips på utflykter och väljer själv.`, name: `Klokt`, why: `AI:n föreslår och du bestämmer. Så ska det vara.` },
      { ok: 1, scene: `AI:n tipsar om ett kafé. Du kollar öppettiden innan du går.`, name: `Klokt`, why: `Smart. Då slipper du gå i onödan.` },
    ],
    success: `Du ordnade ett helt kalas tillsammans med en AI.`,
    adviceTitle: `Det är du som bestämmer`,
    remember: `AI:n föreslår, men du bestämmer. Är du osäker, fråga någon du litar på.`,
  },
].map((e) => ({ minutes: 3, tasks: [0, 1, 2], ...e }));

var SIGNS = {
  fee: `Ett litet belopp får oss att sänka garden. De vill åt kortet, inte 19 kronor.`,
  press: `Stress gör att vi inte hinner tänka.`,
  address: `Adressen liknar företagets, men är en annan.`,
};
var PEOPLE = [
  { name: `Fjällel`, number: `010-XXX 14 10` },
  { name: `Siv Lind`, number: `070-XXX 22 15` },
  { name: `Tallpost`, number: `010-XXX 70 30` },
  { name: `Gläntans bibliotek`, number: `010-XXX 31 80` },
  { name: `Norrviks Spar`, number: `010-XXX 55 20` },
];
/* Varje kapitel har sina egna kontakter och bokmärken */
var chap = (e) => (e > 4 ? 1 : 0), CH = [
  { title: `Trygg med mobilen`, text: `Öva på sms, samtal och länkar i en mobil där allt är på låtsas.` },
  { title: `Fråga en AI`, text: `Få idéer, hjälp med orden och svar på det du undrar. Lugnt och enkelt.` },
], full = (e, t) => [0, 1, 2, 3, 4].every((n) => e.includes(t * 5 + n));
var SITES = [
  { name: `Fjällel`, domain: `fjallel.example`, page: `Mina fakturor`, item: `Elräkning`, status: `Betald en gång`, text: `Vi har fått 680 kr. Det finns ingen återbetalning.` },
  { name: `Tallpost`, domain: `tallpost.example`, page: `Mina leveranser`, item: `Paket TP 180`, status: `På väg`, text: `Ingen extra avgift. Vi har alla uppgifter som behövs.` },
  { name: `Gläntans bibliotek`, domain: `glantan.example`, page: `Öppettider`, item: `I dag`, status: `Stängt`, plain: !0, text: `I morgon öppnar vi klockan 10.` },
  { name: `Norrviks Spar`, domain: `norrviks.example`, page: `Kontakta oss`, item: `Telefon`, status: `010-XXX 55 20`, plain: !0, text: `Vi ber aldrig om dina koder.` },
];

function wx(e) {
  arrived = ``;
  return { v: 3, lesson: e, step: 0, screen: e === 3 ? `ringing` : `home`, history: [], read: !1, signs: [], contact: 0, site: 0, order: [], deck: [], checked: !1, chat: !1, denied: !1, finished: !1 };
}
function shuffle(e) {
  let t = e.map((e, t) => t);
  for (let e = t.length - 1; e > 0; e--) {
    let n = Math.floor(Math.random() * (e + 1));
    [t[e], t[n]] = [t[n], t[e]];
  }
  return t;
}
function today() {
  let e = new Date().toLocaleDateString(`sv-SE`, { weekday: `long`, day: `numeric`, month: `long` });
  return e[0].toUpperCase() + e.slice(1);
}
/* Vad som händer när man trycker på något i mobilen */
function Ex(e, t, n = 0) {
  let r = { ...e, feedback: void 0, wait: 0 },
    L = mx[r.lesson],
    say = (e, t = !0, n) => { r.feedback = { kind: t ? `good` : `note`, text: e, badge: n }; },
    first = (e) => { r.first === void 0 && (r.first = e); },
    /* Ett val får alltid ett tydligt besked innan man går vidare */
    verdict = (e, t, n, i = t ? `Tryggt val` : `Riskabelt val`) => { (say(e, t, i), first(t), (r.pick = n)); },
    rest = r.lesson === 0 ? `sms` : `home`,
    go = (e) => { ((r.history = [...r.history, r.screen].slice(-12)), (r.screen = e)); },
    clear = (e) => { ((r.screen = e), (r.history = [])); },
    look = (e, t, n = r.lesson === 0 ? `sms` : `home`) => { (r.step === 0 && (r.step = 1), clear(n), e && say(e, t)); },
    judge = () => { ((r.step = 2), clear(`judge`), (r.order = []), (r.deck = shuffle(L.cases))); };
  if (t === `judge`) return (judge(), r);
  if (t === `go`) return ((r.draft = void 0), (r.step = 1), clear(r.pick || `home`), (r.pick = void 0), r);
  if (r.screen === `fake` && [`back`, `home`, `closeFake`].includes(t)) {
    if (r.step) look(`Du lämnade sidan utan att fylla i något.`, !0);
    else (clear(`sms`), verdict(`Du lämnade sidan utan att fylla i något. Nästa gång kan du låta bli länken helt.`, !0, rest, `Bra att du stannade upp`));
    return r;
  }
  switch (t) {
    case `back`:
      ((r.screen = r.history.at(-1) ?? `home`), (r.history = r.history.slice(0, -1)));
      break;
    case `home`:
      clear(`home`);
      break;
    case `sms`:
      (go(`sms`), (r.read = !0));
      break;
    case `messages`:
    case `contacts`:
    case `browser`:
    case `id`:
    case `details`:
      go(t);
      break;
    case `open`:
      go(`fake`);
      break;
    case `danger`:
      r.step ? look(L.danger, !1) : verdict(L.danger, !1, rest);
      break;
    case `check`:
    case `trash`:
    case `ask`:
      verdict(L.after[t], !0, rest);
      break;
    case `preview`:
      verdict(`Att titta på adressen är ofarligt. Jämför den nu med den riktiga.`, !0, `link`);
      break;
    case `reply`:
      ((r.chat = !0), verdict(`Här hade pengarna kunnat gå till en bedragare. ` + CALM + ` Hur kan du ta reda på om det är Siv?`, !1, `home`));
      break;
    case `sender`:
      r.lesson === 1 && r.step === 0 ? verdict(`Att titta är ofarligt. Men numret säger inte säkert vem som skriver.`, !0, `sender`) : (go(`sender`), say(`Namn och nummer kan vara förfalskade. Kolla hellre på egen hand.`, !1));
      break;
    case `unknown`:
      say(`Då når du den som skickade sms:et. Använd hellre ett nummer du redan har.`, !1);
      break;
    case `contact`:
      (go(`contact`), (r.contact = n), r.lesson === 1 && n === 1 && r.read && say(`Det här numret hade du redan. Sms:et kom från ett annat.`));
      break;
    case `call`:
      if (r.screen === `sms`) verdict(L.after.call, !0, `home`);
      else (go(`call`), r.contact === L.contact && r.read && ((r.checked = !0), first(!0), r.step === 0 && (r.step = 1)));
      break;
    case `ai`:
      (go(`ai`), (r.read = !0));
      break;
    case `draft`:
      r.draft = n;
      break;
    case `send`:
      r.draft !== void 0 && (r.wait = 1);
      break;
    case `act`:
    case `answered`: {
      let e = (r.step ? L.add.items : L.start.options)[(r.draft = n)];
      if (t === `act` && e.me) r.wait = 1;
      else if (r.step) (say(e.why, !0, e.badge), (r.signs = [...r.signs, n]));
      else verdict(e.why, e.ok, L.site === void 0 ? `ai` : `home`, e.badge);
      break;
    }
    case `add`:
      ((r.draft = n), (r.wait = 1));
      break;
    case `cut`:
      (say(L.cuts[n], !0, `Bra att ta bort`), r.signs.includes(n) || (r.signs = [...r.signs, n]));
      break;
    case `keep`:
      say(`Det här behöver AI:n veta för att kunna hjälpa dig. Låt det stå kvar.`, !1, `Inte den här`);
      break;
    case `answer`:
      clear(`incoming`);
      break;
    case `decline`:
      (first(!0), look(DECLINED), (r.feedback.badge = `Tryggt val`));
      break;
    case `hangup`:
      if (r.screen === `incoming`) (first(!0), look(`Vill du veta mer kan du själv ringa upp banken.`), (r.feedback.badge = `Tryggt val`));
      else if (r.checked && r.lesson !== 0) judge();
      else (clear(`home`), r.checked && say(`Du frågade Tallpost själv, och det finns ingen avgift.`, !0, `Rätt väg`));
      break;
    case `idRequest`:
      ((r.step = 1), clear(`id`));
      break;
    case `site`:
      (go(`site`), (r.site = n));
      break;
    case `account`:
      (go(`account`), r.site === L.site && r.read && ((r.checked = !0), first(!0), r.step === 0 && (r.step = 1), say(L.found || `Du kollade själv, och det finns ingen avgift.`, !0, `Rätt väg`)));
      break;
    case `approve`:
      ((r.denied = !0), clear(`idDone`), first(!1), say(`Här hade 12 500 kr kunnat försvinna från ditt konto. ` + CALM + ` Händer det på riktigt: ring din bank direkt.`, !1, `Riskabelt val`));
      break;
    case `deny`:
      ((r.denied = !0), clear(`idDone`), first(!0), say(`Personen sa att du skulle stoppa ett uttag. Egentligen skulle du ha skrivit under en överföring.`, !0, `Tryggt val`));
      break;
    case `fee`:
    case `press`:
    case `address`:
      (say(SIGNS[t], !0, `Rätt, det är konstigt`), r.signs.includes(t) || (r.signs = [...r.signs, t]));
      break;
    case `neutral`:
      say(`Så kan ett äkta sms också se ut. Prova en annan del.`, !1, `Inte den här`);
      break;
    case `yes`:
    case `no`: {
      let e = L.cases[r.deck[r.order.length >> 1]],
        n = (t === `yes`) === !!e.ok;
      (say(e.why, n, n ? `Rätt!` : `Inte den här gången`), (r.order = [...r.order, n]));
      break;
    }
    case `next`:
      r.order.length === r.deck.length * 2 - 1 ? ((r.step = 3), (r.finished = !0)) : (r.order = [...r.order, 0]);
      break;
  }
  return r;
}
function hasHelp(e) {
  if (e.wait) return !0;
  return e.step > 1 || e.screen === `details` || e.screen === `idDone` || (e.screen === `sms` && e.step === 0);
}
/* Uppgiften ovanför mobilen */
function xx(e) {
  let L = mx[e.lesson];
  if (e.pick) return `Så här gick det.`;
  if (e.wait) return `Vänta lite. AI:n svarar.`;
  if (e.screen === `incoming`) return `Läs eller lyssna på vad personen säger. Vad gör du?`;
  if (e.screen === `call`) return `Läs svaret och lägg på när du är klar.`;
  if (e.screen === `fake`) return `Du har öppnat sidan. Vad gör du nu?`;
  if (e.step === 0 && L.start) return e.screen === `ai` ? L.start.ask : L.intro;
  if (e.step === 0) return e.lesson === 3 ? L.intro : e.screen === `sms` ? `Läs sms:et. Vad gör du nu?` : e.read ? `Vad gör du med sms:et? Välj själv i mobilen.` : L.intro;
  if (e.step === 1) {
    if (e.lesson === 0) return e.screen === `sms` ? `Det var en bluff. Tryck på det som känns konstigt i sms:et.` : `Det var en bluff. Öppna sms:et igen, så tittar vi på vad som var konstigt.`;
    if (e.checked || e.screen === `idDone`) return `Nu vet du hur det låg till.`;
    return L.look;
  }
  return L.ask;
}
/* Ledtråden och ramen som visar var man kan trycka */
function bx(e) {
  let { screen: t, step: n } = e,
    L = mx[e.lesson],
    r = (e, t, n) => ({ action: e, text: t, index: n }),
    who = L.contact === void 0 ? `` : PEOPLE[L.contact].name;
  if (e.pick) return r(`go`, `Läs förklaringen. Gå vidare när du är klar.`);
  if (n === 2) return e.order.length % 2 ? r(`next`, `Läs förklaringen. Gå vidare när du är klar.`) : r(`-`, L.cases[e.deck[e.order.length >> 1]].address ? `Titta på det som står precis före första snedstrecket.` : `Har du startat det här själv? Är det bråttom, eller handlar det om pengar eller uppgifter?`);
  if (L.start && n === 0) {
    if (t !== `ai`) return r(`ai`, `Tryck på den lila appen AI-chatt.`);
    if (!L.start.send) return r(`-`, `Ta den tid du behöver. Vad skulle du göra hemma?`);
    return e.draft === void 0 ? r(`-`, `Välj en av fraserna. Den hamnar i rutan längst ner.`) : r(`send`, `Tryck på Skicka.`);
  }
  if (L.words && n === 1) return e.signs.length > 2 ? r(`judge`, `Gå vidare när du är klar.`) : r(`-`, `Leta efter nummer och koder. Det finns tre saker att ta bort.`);
  if (L.add && n === 1) return e.signs.length > 1 ? r(`judge`, `Gå vidare när du är klar.`) : r(`-`, `Tryck på en av fraserna och läs det nya svaret.`);
  if (t === `call`) return r(`hangup`, `Läs vad personen säger. Tryck sedan på Lägg på.`);
  if (t === `ringing`) return r(`-`, `Du känner inte igen numret. Måste du svara?`);
  if (t === `incoming`) return r(`-`, `Personen ringde upp dig. Hur kan du veta vem det är?`);
  if (t === `fake`) return r(`-`, `Tänk efter. Hur kom du hit, och vad vill sidan att du gör?`);
  if (e.lesson === 3) {
    if (t === `home`) return r(`id`, `Öppna appen Mitt ID med fingeravtrycket.`);
    if (t === `id`) return r(`details`, `Tryck på Visa detaljer. Läs vem som frågar och vad det gäller.`);
    if (t === `details`) return r(`-`, `Har du själv startat det här? Stämmer det med vad personen sa?`);
    if (t === `idDone`) return r(`judge`, `Gå vidare när du är klar.`);
    return r(`home`, `Tryck på Hem för att komma till apparna.`);
  }
  if (t === `sms` && n === 0) return r(`-`, `Ta den tid du behöver. Vad skulle du göra hemma?`);
  if (e.lesson === 0 && n === 1 && t === `sms`) return r(`-`, `Vad vill de att du ska göra, och hur snabbt?`);
  if (!e.read || (e.lesson === 0 && n === 1)) {
    if (t === `home`) return e.read ? r(`messages`, `Öppna den gröna appen Meddelanden.`) : r(`notification`, `Tryck på det vita meddelandet från ` + L.from + `.`);
    if (t === `messages`) return r(`sms`, `Öppna sms:et från ` + L.from + `.`);
    return r(`home`, `Tryck på Hem för att komma till apparna.`);
  }
  if (e.checked) return r(`judge`, `Gå vidare när du är klar.`);
  if (t === `browser` && L.site !== void 0) return r(`site`, `Välj det sparade bokmärket för ` + who + `.`, L.site);
  if (t === `site` && e.site === L.site) return r(`account`, `Välj ` + SITES[e.site].page + `.`);
  if (t === `contacts`) return r(`contact`, `Välj ` + who + ` bland dina sparade kontakter.`, L.contact);
  if (t === `contact` && e.contact === L.contact) return r(`call`, `Tryck på Ring. Då använder du numret du redan har.`);
  if (t === `home`) return L.site === void 0 ? r(`contacts`, `Öppna den orange appen Kontakter.`) : r(`browser`, `Öppna Webbläsare, den blå jordgloben. Du kan också ringa via Kontakter.`);
  return r(`home`, `Tryck på Hem för att komma till apparna.`);
}
/* Ett darrigt finger trycker ofta två gånger. Det andra trycket ska inte råka välja något på nästa skärm. */
var lastTap = -1e4;
function steady(e) {
  return () => {
    let t = performance.now();
    if (t - lastTap < 400) return;
    ((lastTap = t), e());
  };
}
function t5({ act: e, cue: t }) {
  return (n, r, i = n) => {
    let a = t && t.action === i && t.index === r;
    return { type: `button`, onClick: steady(() => e(n, r)), "data-guided": a || void 0, "aria-describedby": a ? `hint` : void 0 };
  };
}
/* Pling, vibration och ljus när något kommer. Spelas en gång, aldrig i slinga. */
var audio, arrived = ``, quiet = !1;
try { quiet = localStorage.getItem(`digital-vardag-ljud`) === `av`; } catch {}
/* Inspelade röster. Karin läser bara när man har bett om det, bedragaren följer ljudknappen. */
var clips = {}, playing = [], turn = 0, karin = !1, listeners = new Set();
try { karin = localStorage.getItem(`digital-vardag-karin`) === `på`; } catch {}
function clip(e) {
  return (clips[e] ||= fetch(`./rost/` + e + `.mp3`).then((e) => e.arrayBuffer()).then((e) => audio.decodeAudioData(e)).catch(() => { delete clips[e]; }));
}
function hush() {
  turn++;
  for (let e of playing) try { e.stop(); } catch {}
  playing = [];
}
async function speak(e, t = 0) {
  hush();
  let n = turn;
  if (!audio) return;
  let r = await Promise.all(e.map(clip));
  if (n !== turn || audio.state !== `running`) return;
  let i = audio.currentTime + t;
  for (let e of r) {
    if (!e) continue;
    let t = audio.createBufferSource();
    ((t.buffer = e), t.connect(audio.destination), t.start(i), (i += e.duration + .3), playing.push(t));
  }
}
/* VOICE fylls i av patch.py: texten på skärmen -> ljudfil */
var VOICE = {};
var karinSet = new Set();
function setKarin(e) { karin = e; e || hush(); for (let t of karinSet) t(e); try { localStorage.setItem(`digital-vardag-karin`, e ? `på` : `av`); } catch {} }
function bankLine(e) {
  let { screen: t, feedback: n } = e;
  if (t === `ringing`) return [`intro`];
  if (t === `home` && e.step === 1) return n ? [n.text === DECLINED ? `avbojt` : `lagtpa`] : [];
  if (t === `id` && e.step === 1) return [`visa`];
  if (t === `details`) return [`startat`];
  if (t === `idDone`) return [n?.kind === `good` ? `avvisat` : `skrivit`];
  if (t === `judge`) {
    let t = e.order.length, n = e.deck[t >> 1];
    return t % 2 ? [e.order[t - 1] ? `ratt` : `fel`, `varfor` + n] : [`fall` + n];
  }
  return [];
}
function karinLine(e) {
  if (e.wait) return [];
  if (e.lesson === 3) return bankLine(e);
  if (e.feedback) return [VOICE[e.feedback.badge], VOICE[e.feedback.text]].filter(Boolean);
  if (e.screen === `judge` && e.order.length) return [];
  return [VOICE[xx(e)]].filter(Boolean);
}
function Karin({ s: e, hint: h }) {
  let [t, n] = y.useState(karin),
    r = karinLine(e),
    key = r.join() + (e.screen === `judge` ? e.order.length : e.feedback ? `!` : r.length ? `` : e.screen),
    was = y.useRef({}),
    tip = !hasHelp(e) && !e.pick ? h : void 0,
    choice = e.screen === `details` || (e.screen === `judge` && e.order.length % 2 === 0) || (e.screen === `sms` && e.step === 0 && !e.pick);
  y.useEffect(() => { if (e.lesson === 3) for (let e of [`intro`, `bank1`, `bank2`, `avbojt`, `lagtpa`, `visa`, `startat`]) audio && clip(e); return hush; }, []);
  y.useEffect(() => {
    let o = was.current;
    was.current = t ? { key, tip } : {};
    if (e.screen === `incoming`) return;
    if (!t) return hush();
    let a = [...(key !== o.key ? r : []), ...(tip && tip !== o.tip ? [VOICE[tip]] : [])].filter(Boolean);
    a.length ? speak(a, e.feedback?.kind === `good` ? .75 : e.screen === `ringing` ? 2.1 : e.screen === `home` && e.step === 0 && !tip ? 1.7 : .25) : (r.length && !o.tip) || hush();
  }, [t, key, tip]);
  y.useEffect(() => {
    if (!t || !choice) return;
    let e = setTimeout(() => speak([`vanta`]), 25e3);
    return () => clearTimeout(e);
  }, [t, key, choice]);
  y.useEffect(() => (karinSet.add(n), () => karinSet.delete(n)), []);
  let again = [...r, tip && VOICE[tip]].filter(Boolean);
  return (
    <div className="karin-row">
      <button type="button" className="karin" onClick={() => { if (t && e.screen !== `incoming`) return void (again.length ? speak(again) : 0); (setKarin(!0), n(!0)); }}>
        <Face on={t} /><span>{t ? `Säg igen` : `Läs upp`}</span>
      </button>
    </div>
  );
}
function Bars(e) { return f5(e); }
function Face({ on, big }) { return <span className={`karin-face` + (big ? ` big` : ``)} aria-hidden>K{on && <i />}</span>; }
/* Första besöket: Karin visar hur det går till. Man lär sig genom att göra, en sak i taget. */
var after = 0;
function introFirst(e, t) {
  try { if (localStorage.getItem(`digital-vardag-intro`)) return !1; } catch { return !1; }
  if (e.done.length || Object.keys(e.sessions).length) return !1;
  return ((after = t), !0);
}
var INTRO = [
  [`Hej och välkommen!`, `Jag heter Karin och är en datorröst. Vill du att jag läser högt för dig?`],
  [`Är texten lagom stor?`, `Tryck på den som är skönast att läsa.`],
  [`Det här är en övningsmobil.`, `Allt i den är på låtsas. Tryck på det vita meddelandet.`],
  [`Ibland kan man fastna.`, `Då trycker du på Ledtråd. Prova nu.`],
],
  DONE = { 2: [`Precis så!`, `Du trycker direkt på bilden av mobilen. Inget kan gå fel på riktigt.`], 3: [`Bra!`, `Ledtråden visar vad du kan göra härnäst. Nu är du redo att börja.`] };
function Intro({ start, size, changeSize }) {
  let [n, r] = y.useState(0),
    [ok, i] = y.useState(!1),
    [miss, m] = y.useState(0),
    f = y.useRef(null),
    first = y.useRef(!0),
    [h, p] = (ok && DONE[n]) || INTRO[n],
    say = (e = .15) => speak([VOICE[h + ` ` + p]].filter(Boolean), e),
    go = () => { (i(!1), r(n + 1)); },
    end = () => { try { localStorage.setItem(`digital-vardag-intro`, `sett`); } catch {} hush(); after < 0 ? (location.hash = `start`) : start(after); };
  y.useEffect(() => {
    first.current || f.current?.focus({ preventScroll: !0 });
    first.current = !1;
    window.scrollTo(0, 0);
    (n ? karin : !quiet) && say(ok ? .75 : n ? .15 : .5);
    ok && cheer();
  }, [n, ok]);
  y.useEffect(() => hush, []);
  let next = (t, e = go) => <button type="button" className="primary" onClick={steady(e)}>{t}</button>;
  return (
    <section className={`welcome step-` + n} aria-labelledby="welcome-title">
      <div className="welcome-top"><span>{n + 1} av 4</span><Bars count={n + 1} total={4} /><button type="button" className="skip-intro" onClick={end}>Hoppa över</button></div>
      <div className="welcome-say" data-speak aria-live="polite">
        <Face big on={n === 0 || karin} />
        <div><h1 id="welcome-title" ref={f} tabIndex={-1}>{h}</h1><p>{p}</p></div>
      </div>
      {n === 0 && (
        <div className="welcome-do" key={n}>
          {next(<><SoundIco />Ja, läs för mig</>, () => { (setKarin(!0), go()); })}
          <button type="button" className="soft" onClick={steady(() => { (setKarin(!1), hush(), go()); })}>Nej, jag läser själv</button>
          <p className="welcome-note">Hörs det inget? Höj ljudet och tryck här:<button type="button" className="again" onClick={() => say()}><AgainIco />Säg igen</button></p>
        </div>
      )}
      {n === 1 && (
        <div className="welcome-do" key={n}>
          <div className="sizes" role="radiogroup" aria-labelledby="welcome-title">
            {Sx.map((e, t) => <button type="button" key={t} role="radio" aria-checked={size === t} onClick={() => changeSize(t)}><b style={{ fontSize: [24, 31, 39][t] }} aria-hidden>Aa</b><span>{e}</span>{size === t && <CHECK />}</button>)}
          </div>
          {next(`Det här blir bra`)}
        </div>
      )}
      {n === 2 && (
        <div className="welcome-do" key={n}>
          <section className="phone mini" aria-label="Övningsmobil" onClick={() => ok || m(miss + 1)}>
            <div className="display wallpaper">
              <div className="phone-status" aria-hidden>09:41 <span className="camera" /><span className="flex gap-1"><C8 /><WifiIco /><BatIco /></span></div>
              <div className="phone-view s-home">
                {ok ? (
                  <div className="home-note"><Panel feedback={{ kind: `good`, badge: `Du öppnade meddelandet`, text: `Så gör du i alla lektioner.` }} /></div>
                ) : (
                  <button key={miss} type="button" className={`notification fresh` + (miss ? ` nudge` : ``)} onClick={steady(() => i(!0))}>
                    <span className="notice-header"><AppIcon icon={r8} color="green" />Meddelanden <span className="ml-auto">nu</span></span>
                    <strong>Karin</strong><span>Hej! Tryck här.</span>
                  </button>
                )}
              </div>
            </div>
          </section>
          {ok && next(`Gå vidare`)}
        </div>
      )}
      {n === 3 && (
        <div className="welcome-do" key={n}>
          <div className={`hint-panel` + (ok ? ` visible-hint` : ``)}>
            <button type="button" className="hint" aria-expanded={ok} onClick={steady(() => i(!0))}><Eb />Ledtråd</button>
            {ok && <div id="hint"><p>Så här ser en ledtråd ut. Knappen finns ovanför mobilen.</p></div>}
          </div>
          {ok && next(after < 0 ? `Klar` : after ? `Starta lektionen` : `Starta första lektionen`, end)}
        </div>
      )}
    </section>
  );
}
/* Under Hjälp samlas det man sällan behöver, så att lektionen kan vara lugn */
function KarinSwitch() {
  let [e, t] = y.useState(karin);
  y.useEffect(() => (karinSet.add(t), () => karinSet.delete(t)), []);
  return <button type="button" className="soft karin-switch" role="switch" aria-checked={e} onClick={() => setKarin(!e)}><Face on={e} />Karin läser högt: {e ? `på` : `av`}</button>;
}
function HelpTools({ size, setSize }) {
  let shut = (e) => e.currentTarget.closest(`dialog`).close();
  return (
    <div className="help-tools">
      <KarinSwitch />
      <p id="help-size">Textstorlek</p>
      <div className="sizes" role="radiogroup" aria-labelledby="help-size">
        {Sx.map((e, t) => <button type="button" key={t} role="radio" aria-checked={size === t} onClick={() => setSize(t)}><b style={{ fontSize: [20, 25, 31][t] }} aria-hidden>Aa</b><span>{e}</span>{size === t && <CHECK />}</button>)}
      </div>
      <button type="button" className="soft restart" onClick={(e) => { (shut(e), document.querySelector(`.reset`)?.click()); }}><AgainIco />Börja om lektionen</button>
    </div>
  );
}
function HelpButton() { return <button type="button" className="nav-help" onClick={() => document.querySelector(`.site-header [aria-label="Hjälp"]`)?.click()}><HelpIco />Hjälp</button>; }
function IntroAgain() {
  return <button type="button" className="soft replay" onClick={(e) => { (e.currentTarget.closest(`dialog`)?.close(), (after = -1), (location.hash = `valkommen`)); }}><AgainIco />Visa introduktionen igen</button>;
}
/* Bedragaren pratar, och blir otålig om man tar tid på sig */
var BANK = `Hej, jag ringer från Norrviks Spar. Någon försöker ta ut pengar från ditt konto! Öppna Mitt ID nu och skriv under, så stoppar vi uttaget.`,
  PUSH = `Hallå? Är du kvar? Vi måste skynda oss!`,
  DECLINED = `Du behöver aldrig svara när ett okänt nummer ringer. Men nu väntar det något i Mitt ID.`;
function Caller() {
  let [e, t] = y.useState(!1);
  y.useEffect(() => {
    quiet || speak([`bank1`], .35);
    let e = setTimeout(() => { (t(!0), quiet || speak([`bank2`])); }, 17e3);
    return () => { (clearTimeout(e), hush()); };
  }, []);
  return <div aria-live="polite" className="caller"><div className="speech"><p>”{BANK}”</p></div>{e && <div className="speech pushy"><p>”{PUSH}”</p></div>}</div>;
}
function SoundSwitch() {
  let [e, t] = y.useState(quiet);
  return (
    <button type="button" className="switch" role="switch" aria-checked={!e} onClick={() => { ((quiet = !e), t(quiet)); try { localStorage.setItem(`digital-vardag-ljud`, quiet ? `av` : `på`); } catch {} quiet ? hush() : ring(); }}>
      <span>Ljud och vibration</span><b>{e ? `Av` : `På`}</b><i aria-hidden />
    </button>
  );
}
addEventListener(`click`, () => { try { ((audio ||= new AudioContext()), audio.state === `suspended` && audio.resume()); } catch {} }, !0);
function tones(e, t = .13) {
  if (quiet || !audio || audio.state !== `running`) return;
  let n = audio.currentTime + .03;
  for (let [r, i, a] of e) {
    let e = audio.createOscillator(), o = audio.createGain();
    ((e.frequency.value = r), o.gain.setValueAtTime(0, n + i), o.gain.linearRampToValueAtTime(t, n + i + .014), o.gain.exponentialRampToValueAtTime(.0001, n + i + a), e.connect(o).connect(audio.destination), e.start(n + i), e.stop(n + i + a + .02));
  }
}
function ring(e) {
  if (quiet) return;
  try { navigator.userActivation?.hasBeenActive && navigator.vibrate?.(e ? [220, 160, 220] : [55, 70, 55]); } catch {}
  tones(e ? [[440, 0, .5], [554, .16, .5], [440, .7, .5], [554, .86, .6]] : [[523, 0, .5], [698, .13, .75]]);
}
/* Rätt svar: tre mjuka toner uppåt. Fel svar är tyst, ingen ska behöva skämmas inför rummet. */
function cheer() { tones([[349, 0, .4], [440, .09, .4], [523, .18, .7]], .09); }
function finale() { tones([[349, 0, .5], [440, .13, .5], [523, .26, .5], [698, .42, 1.1], [440, .42, 1.1]], .08); }
/* Ger false tills aviseringen har kommit */
function useArrival(e, t, n = 850) {
  let [r, i] = y.useState(() => !e || arrived === t);
  y.useEffect(() => {
    if (r) return;
    let e = setTimeout(() => { ((arrived = t), i(!0), ring()); }, n);
    return () => clearTimeout(e);
  }, []);
  return r;
}
function AppIcon({ icon: E, color: t }) {
  return <span aria-hidden className={`app-icon ` + t}><E /></span>;
}
function Avatar({ index: e, large: t }) {
  let E = [fx, ix, s8, v6, x8][e];
  return <span aria-hidden className={`avatar avatar-` + e + (t ? ` large` : ``)}><E /></span>;
}
/* Panelen längst ner: där svarar man och där kommer förklaringen */
function Panel({ title, feedback: f, children }) {
  let E = f && f.kind === `good` ? CHECK : INFO;
  return (
    <div className={`panel` + (f && f.badge ? ` tint-` + f.kind : ``)}>
      {title && <h3>{title}</h3>}
      {f && (
        <div key={f.text} className={`answer is-` + f.kind}>
          <span className="dot" aria-hidden><E /></span>
          <p>{f.badge && <strong>{f.badge}</strong>}{f.text}</p>
        </div>
      )}
      {children}
    </div>
  );
}
/* Hjälp mig välja: ett par frågor som går att använda på riktigt också */
var HELP = {
  message: [[`Är det bråttom, eller hotar någon?`, !1], [`Vill de ha pengar, koder eller att du trycker på en länk?`, !1]],
  id: [[`Har du själv startat det här?`, !0], [`Stämmer namnet med det du håller på med?`, !0]],
  address: [[`Står exakt rätt adress precis före första snedstrecket?`, !0]],
};
Object.assign(HELP, {
  passar: [[`Kan AI:n veta svaret, eller hjälpa dig med orden?`, !0]],
  mer: [[`Står det vem eller vad det gäller?`, !0], [`Står det vad du vill ha hjälp med?`, !0]],
  kolla: [[`Kan det gå illa om svaret är fel?`, !1], [`Är det en tid, ett pris eller en regel?`, !1]],
  hemligt: [[`Finns det en kod eller ett nummer som bara är ditt?`, !1]],
  sist: [[`Vill någon ha en kod eller pengar?`, !1], [`Är det du som bestämmer till slut?`, !0]],
});
var ADVICE = {
  mer: [[`Det räcker.`, `AI:n vet vad du menar.`], [`Något saknas.`, `Då får AI:n gissa.`]],
  passar: [[`Fråga på.`, `Det här kan AI:n hjälpa dig med.`], [`Fråga hellre någon annan.`, `AI:n vet inte det här.`]],
  kolla: [[`Det räcker bra.`, `Här finns inget rätt eller fel.`], [`Kolla en gång till.`, `Det tar bara en liten stund.`]],
  hemligt: [[`Fråga på.`, `Här finns inget privat.`], [`Behåll det för dig själv.`, `AI:n klarar sig utan det.`]],
  sist: [[`Det låter klokt.`, `Du bestämmer själv.`], [`Stanna upp.`, `Fråga gärna någon du litar på.`]],
};
function Choose({ title, kind, start, children }) {
  let q = HELP[kind],
    [n, r] = y.useState(-1),
    [bad, i] = y.useState(0),
    f = y.useRef(null),
    on = n >= 0 && n < q.length;
  y.useEffect(() => { n >= 0 && f.current?.focus({ preventScroll: !0 }); }, [n]);
  let a = (e) => { (e !== q[n][1] && i(bad + 1), r(n + 1)); };
  return (
    <div className="panel">
      {on ? (
        <div className="ask">
          <small>Fråga {n + 1} av {q.length}</small>
          <h3 ref={f} tabIndex={-1}>{q[n][0]}</h3>
          <div className="yesno"><button type="button" onClick={steady(() => a(!0))}>Ja</button><button type="button" onClick={steady(() => a(!1))}>Nej</button></div>
        </div>
      ) : (
        <>
          {n < 0 ? (
            <div className="panel-head"><h3>{title}</h3><button type="button" className="helper" onClick={steady(() => r(0))}><Eb />Hjälp mig välja</button></div>
          ) : (
            <p ref={f} tabIndex={-1} className={`advice ` + (bad ? `stop` : `fine`)}>{bad ? <INFO /> : <SHIELD />}<span>{ADVICE[kind] ? <><b>{ADVICE[kind][bad ? 1 : 0][0]}</b> {ADVICE[kind][bad ? 1 : 0][1]}</> : bad ? (start ? <><b>Varningssignal!</b> Kolla själv först.</> : <><b>Varningssignal!</b> Stanna upp.</>) : <><b>Inga varningssignaler.</b> Det talar för att det är tryggt.</>}</span></p>
          )}
          {children}
        </>
      )}
    </div>
  );
}
/* Efter ett svar: visa vad som var rätt och vad man själv valde */
function Result({ labels, ok, right }) {
  return (
    <ul className="result">
      {labels.map((e, t) => {
        let n = (t === 0) === !!ok, r = n === right;
        return <li key={t} className={n ? `ok` : r ? `miss` : ``}>{n ? <CHECK /> : r ? <XIco /> : null}<span>{e}</span>{n ? <small>{right ? `Ditt svar` : `Rätt svar`}</small> : r ? <small>Ditt svar</small> : null}</li>;
      })}
    </ul>
  );
}
function Outcome({ s: e, lesson: L }) {
  y.useEffect(() => { let e = setTimeout(finale, 250); karin && speak([L === mx[3] ? `slut` : VOICE[`Bra jobbat! Lektionen är klar.`]], 2.1); return () => { (clearTimeout(e), hush()); }; }, []);
  let t = (e?.order || []).filter((e, t) => t % 2 === 0), n = t.filter(Boolean).length, r = e?.first !== !1;
  return (
    <>
      <p>{L.start ? L.success : r && n === t.length ? `Du gjorde trygga val hela vägen.` : `Bättre att det händer här än på riktigt. Nu vet du vad du ska titta efter.`}</p>
      <ul className="outcome">
        <li className={r ? `ok` : `miss`}>{r ? <CHECK /> : <INFO />}<span>Ditt första val</span><b>{L.start ? (r ? `Bra` : `Nu vet du`) : r ? `Tryggt` : `Riskabelt`}</b></li>
        <li className={n === t.length ? `ok` : `miss`}>{n === t.length ? <CHECK /> : <INFO />}<span>Nya fall</span><b>{n} av {t.length} rätt</b></li>
      </ul>
    </>
  );
}
function Header({ name, note }) {
  return (
    <div className="thread">
      <span className="person"><PERSON /></span>
      <span><b>{name}</b>{note && <small>{note}</small>}</span>
    </div>
  );
}
function Request({ kind, name, text, amount }) {
  return (
    <div className="request-card">
      <span className="seal" aria-hidden><FINGER /></span>
      <p>{kind}</p>
      <strong>{name}</strong>
      {text && <p>{text}</p>}
      {amount && <b>{amount}</b>}
    </div>
  );
}
function Home({ s: e, bind: t }) {
  let L = mx[e.lesson],
    id = e.lesson === 3 && e.step === 1 && !e.denied,
    has = (!e.read && e.lesson !== 3 && !L.start) || id,
    fresh = y.useRef(arrived !== e.lesson + `:` + e.step),
    here = useArrival(has, e.lesson + `:` + e.step),
    apps = [[`messages`, `Meddelanden`, r8, `green`], [`contacts`, `Kontakter`, PeopleIco, `orange`], [`browser`, `Webbläsare`, Globe, `blue`], L.start ? [`ai`, `AI-chatt`, AiIco, `purple`] : [`id`, `Mitt ID`, gb, `teal`]];
  return (
    <div className="home-screen">
      <div className="phone-time" aria-hidden>09:41</div>
      <div className="phone-date" aria-hidden>{today()}</div>
      {has && here && (
        <button className={`notification` + (fresh.current ? ` fresh` : ``)} {...t(id ? `id` : `sms`, void 0, `notification`)}>
          <span className="notice-header">
            <AppIcon icon={id ? gb : r8} color={id ? `teal` : `green`} />
            {id ? `Mitt ID` : `Meddelanden`} <span className="ml-auto">nu</span>
          </span>
          <strong>{id ? `Ny begäran` : L.from}</strong>
          <span>{id ? `Du har en ny begäran om underskrift.` : L.preview}</span>
        </button>
      )}
      {e.feedback && <div className="home-note"><Panel feedback={e.feedback} /></div>}
      <div className="app-grid">
        {apps.map(([e, n, r, i]) => <button key={e} {...t(e)}><AppIcon icon={r} color={i} /><span>{n}</span></button>)}
      </div>
    </div>
  );
}
function Chat() {
  y.useEffect(() => { let e = setTimeout(ring, 650); return () => clearTimeout(e); }, []);
  return <><div className="bubble mine">Självklart! Vad ska jag göra?</div><div className="bubble pop">Tack! Skicka pengarna nu, jag har bråttom.</div></>;
}
function Ringing() {
  y.useEffect(() => { let e = setTimeout(() => ring(!0), 350); return () => clearTimeout(e); }, []);
  return null;
}
function Sms({ s: e, bind: t }) {
  let L = mx[e.lesson],
    signs = e.lesson === 0 && e.step === 1,
    w = (n, r) => (
      <button className="word" aria-pressed={n === `neutral` ? void 0 : e.signs.includes(n)} {...t(n)}>
        {r}{e.signs.includes(n) && <i aria-hidden><CHECK /></i>}
      </button>
    );
  return (
    <>
      {e.pick ? <Header name={L.from} /> : <button className="thread" {...t(`sender`)}><span className="person"><PERSON /></span><b>{L.from}</b><CHEV /></button>}
      <div className="message-date">SMS · I dag 09:41</div>
      {signs ? (
        <div className="bubble read">
          {w(`neutral`, `Ditt paket kunde inte levereras.`)} {w(`fee`, `Betala 19 kr`)} {w(`press`, `inom 30 minuter`)} {w(`neutral`, `för att undvika retur.`)} {w(`address`, L.url)}
        </div>
      ) : (
        <div className="bubble">
          {L.sms}
          {L.url && (e.pick ? <span className="case-link">{L.linkText || L.url}</span> : <button className="sms-link" {...t(`open`)}>{L.linkText || L.url}</button>)}
        </div>
      )}
      {e.chat && <Chat />}
      {e.pick ? (
        <Panel feedback={e.feedback}><button className="phone-btn" {...t(`go`)}>Gå vidare</button></Panel>
      ) : e.step === 0 ? (
        <Choose title="Vad gör du?" kind="message" start>
          <ul className="list">{L.choices.map(([e, n, E]) => <li key={e}><button {...t(e)}><E />{n}</button></li>)}</ul>
        </Choose>
      ) : signs ? (
        <Panel feedback={e.feedback}>
          <p className="found"><span className="count" aria-hidden>{[0, 1, 2].map((t) => <span key={t} className={t < e.signs.length ? `on` : ``} />)}</span>{e.signs.length} av 3 hittade</p>
          {e.signs.length > 1 && <button className="phone-btn" {...t(`judge`)}>Gå vidare</button>}
        </Panel>
      ) : (
        e.feedback && <Panel feedback={e.feedback} />
      )}
    </>
  );
}
/* Egna, enkla ikoner: en form var, läsbara även små */
function AiIco() {
  return <svg className="solid" viewBox="0 0 24 24" aria-hidden><path d="M6.2 3h11.6A4.2 4.2 0 0 1 22 7.2v6.6a4.2 4.2 0 0 1-4.2 4.2h-5.3l-4.6 3.7c-.6.5-1.4.1-1.4-.7v-3.1A4.2 4.2 0 0 1 2 13.8V7.2A4.2 4.2 0 0 1 6.2 3z" fill="#fff" stroke="none" /><path d="m6.7 14 3-7.4h.4l3 7.4M7.9 11.6h4M16.5 6.6V14" fill="none" stroke="#6a3bc4" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg>;
}
function PeopleIco() {
  return <svg className="solid" viewBox="0 0 24 24" aria-hidden><circle cx="12" cy="8" r="4.4" fill="#fff" stroke="none" /><path d="M3.8 20.2c0-4 3.6-6.4 8.2-6.4s8.2 2.4 8.2 6.4c0 .6-.4 1-1 1H4.8c-.6 0-1-.4-1-1z" fill="#fff" stroke="none" /></svg>;
}
function Globe() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden><circle cx="12" cy="12" r="9.2" /><ellipse cx="12" cy="12" rx="4" ry="9.2" /><path d="M2.8 12h18.4M4.2 7.2h15.6M4.2 16.8h15.6" /></svg>;
}
function SendIco() { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 19V5M6 11l6-6 6 6" /></svg>; }
/* AI-chatten. Svaren är skrivna i förväg: inget skickas någonstans. */
function meal(e) {
  let [a, b, c] = [0, 1, 2].map((t) => e.includes(t));
  return [b ? `Köttbullar` : `Ugnsbakad lax`, ` med potatis till `, a ? `två` : `fyra`, ` personer. Klart på `, c ? `en halvtimme` : `en timme`, `.`];
}
/* Svaret skrivs fram ord för ord. Rutan har full storlek från början, så inget hoppar. Tryck för att se allt. */
function Write({ parts, done }) {
  let words = parts.flatMap((e, t) => (e.match(/\S+\s*|\s+/g) || []).map((n) => [n, t])),
    [n, r] = y.useState(calm() ? words.length : 0);
  y.useEffect(() => {
    let e = setTimeout(() => (n < words.length ? r(n + 1) : done()), n < words.length ? (/[.!?]\s*$/.test(words[n - 1]?.[0] ?? ``) ? 330 : 125) : 350);
    return () => clearTimeout(e);
  }, [n]);
  return <div className="bubble ai writing" onClick={() => r(words.length)}><span className="sr-only">AI:n skriver</span><span aria-hidden>{words.map(([e], t) => <span key={t} className={t < n ? `on` : ``}>{e}</span>)}</span></div>;
}
var calm = () => matchMedia(`(prefers-reduced-motion: reduce)`).matches;
function Ai({ s: e, bind: t, act }) {
  let L = mx[e.lesson], S = L.start, A = L.add, W = L.words, one = e.step === 1,
    [hello] = y.useState(`Hej! Vad vill du ha hjälp med?`),
    mine = e.draft === void 0 ? void 0 : one ? A?.items[e.draft] : S.options[e.draft],
    sent = mine && (e.wait || e.pick || (one && e.signs.includes(e.draft))),
    [thinking, think] = y.useState(!0);
  y.useEffect(() => {
    if (!e.wait) return;
    think(!0);
    let t = setTimeout(() => think(!1), 900);
    return () => clearTimeout(t);
  }, [e.wait, e.draft]);
  let says = !e.wait ? [] : one && A?.meal ? meal([...e.signs, e.draft]) : [mine.reply],
    dots = thinking ? <div className="bubble ai thinking" role="status"><span className="sr-only">AI:n tänker</span><i /><i /><i /></div> : <Write key={`w` + e.draft} parts={says} done={() => act(`answered`, e.draft)} />,
    done = one && e.signs.length > (W ? 2 : 1);
  if (one && W)
    return (
      <>
        <AiHead />
        <div className="bubble mine edit">{W.map(([n, r], i) => { if (r !== void 0 && e.signs.includes(r) && (done || r !== e.signs.at(-1))) return null; let a = e.signs.includes(r); return <button key={i} className="word" aria-pressed={r === void 0 ? void 0 : a} {...t(r === void 0 ? `keep` : `cut`, r)}>{a ? <s>{n}</s> : n}</button>; })}</div>
        <Panel feedback={e.feedback}>
          {!done && <p className="found"><Dots n={e.signs.length} />{e.signs.length} av 3 borttagna</p>}
          {done && <button className="phone-btn" {...t(`judge`)}>Gå vidare</button>}
        </Panel>
      </>
    );
  if (one && A) {
    let was = e.signs.filter((n) => !e.wait || n !== e.draft), m = A.meal && meal(e.signs), last = e.signs.at(-1);
    return (
      <>
        <AiHead />
        {A.first && <div className="bubble mine still">{A.first}{was.map((e) => ` ` + A.items[e].text).join(``)}</div>}
        {!A.first && !sent && <div className="bubble ai still">{A.base}</div>}
        {sent && !A.first && <div className="bubble mine" key={e.draft}>{mine.text}</div>}
        {A.first && e.wait ? <div className="bubble mine" key={e.draft}>{mine.text}</div> : null}
        {e.wait ? dots : A.meal ? <div className="bubble ai still" key={`m` + e.signs.length}>{m.map((e, t) => (last !== void 0 && t === [2, 0, 4][last] ? <mark key={t}>{e}</mark> : e))}</div> : sent && <div className="bubble ai still" key={`a` + e.draft}>{mine.reply}</div>}
        {!e.wait && (
          <Panel feedback={e.feedback} title={e.signs.length ? void 0 : A.title}>
            {e.signs.length < 3 && <ul className="list phrases">{A.items.map((n, r) => !e.signs.includes(r) && <li key={r}><button {...t(`add`, r)}>{n.text}</button></li>)}</ul>}
            {done && <button className="phone-btn" {...t(`judge`)}>Gå vidare</button>}
          </Panel>
        )}
      </>
    );
  }
  return (
    <>
      <AiHead />
      {S.said ? <>{!sent && <div className="bubble mine still">{S.said[0]}</div>}<div className="bubble ai still">{S.said[1]}</div></> : !sent && <div className="bubble ai still">{hello}</div>}
      {sent && (mine.me || S.send) && <div className="bubble mine">{mine.me || mine.text}</div>}
      {e.wait ? dots : null}
      {e.pick && mine?.reply && <div className="bubble ai still">{mine.reply}</div>}
      {e.pick ? (
        <Panel feedback={e.feedback}><button className="phone-btn" {...t(`go`)}>Gå vidare</button></Panel>
      ) : e.wait || one ? null : S.send ? (
        <div className="panel write" role="group" aria-label="Välj vad du vill skriva">
          <ul className="list phrases">{S.options.map((n, r) => <li key={r}><button aria-pressed={e.draft === r} {...t(`draft`, r)}>{n.text}</button></li>)}</ul>
          <div className="composer">
            <p className={mine ? `` : `ghost`} aria-live="polite">{mine ? mine.text : `Skriv din fråga`}</p>
            <button className="phone-btn" disabled={!mine} {...t(`send`)}><SendIco />Skicka</button>
          </div>
        </div>
      ) : (
        <Panel title="Vad gör du nu?"><ul className="list">{S.options.map((n, r) => { let E = n.icon; return <li key={r}><button {...t(`act`, r)}><E />{n.text}</button></li>; })}</ul></Panel>
      )}
    </>
  );
}
function AiHead() { return <div className="thread plain ai-head"><AppIcon icon={AiIco} color="purple" /><span><b>AI-chatt</b><small>En dator svarar</small></span></div>; }
function Dots({ n }) { return <span className="count" aria-hidden>{[0, 1, 2].map((e) => <span key={e} className={e < n ? `on` : ``} />)}</span>; }
function Judge({ s: e, bind: t }) {
  let L = mx[e.lesson],
    n = e.order.length,
    i = n >> 1,
    c = L.cases[e.deck[i]];
  return (
    <>
      {c.from ? <Header name={c.from} note={c.note} /> : <div className="thread plain"><b>{c.address ? `Webbläsare` : c.call ? `Okänt nummer ringer` : L.start ? (c.me ? `AI-chatt` : `Vad tycker du?`) : `Mitt ID`}</b></div>}
      <div className="message-date">{i + 1} av {e.deck.length}</div>
      <div className="case" key={i}>
        {c.text && <div className="bubble">{c.text}{c.url && <span className="case-link">{c.url}</span>}</div>}
        {c.scene && <p className="scene">{c.scene}</p>}
        {c.me && <div className="bubble mine">{c.me}</div>}
        {c.ai && <div className="bubble ai">{c.ai}</div>}
        {c.id && <Request kind={c.id[0]} name={c.id[1]} amount={c.id[2]} />}
        {c.call && <div className="speech"><span className="call-icon" aria-hidden><CallIco /></span><p>”{c.call}”</p></div>}
        {c.address && (
          <>
            <p className="scene">Den riktiga adressen är <b>{c.known}</b></p>
            <div className="url-bar"><GLOBE /><span>{c.address[0]}<wbr />{n % 2 ? <mark className={c.ok ? `right` : `wrong`}>{c.address[1]}</mark> : c.address[1]}<wbr />{c.address[2]}</span></div>
          </>
        )}
      </div>
      {n % 2 ? (
        <Panel feedback={e.feedback}><Result labels={L.labels} ok={c.ok} right={e.order[n - 1]} /><button className="phone-btn" {...t(`next`)}>{i + 1 === e.deck.length ? `Se hur det gick` : `Nästa`}</button></Panel>
      ) : (
        <Choose key={i} title="Vad tror du?" kind={L.help || (c.id ? `id` : c.address ? `address` : `message`)}>
          <div className="two">
            <button {...t(`yes`)}><SHIELD />{L.labels[0]}</button>
            <button {...t(`no`)}>{e.lesson === 2 || e.lesson === 3 ? <XIco /> : <INFO />}{L.labels[1]}</button>
          </div>
        </Choose>
      )}
    </>
  );
}
function Screen({ s: e, bind: t, act }) {
  let { screen: n, site: i, contact: a } = e,
    L = mx[e.lesson],
    note = e.feedback && <Panel feedback={e.feedback} />;
  switch (n) {
    case `home`: return <Home s={e} bind={t} />;
    case `sms`: return <Sms s={e} bind={t} />;
    case `ai`: return <Ai s={e} bind={t} act={act} />;
    case `judge`: return <Judge s={e} bind={t} />;
    case `messages`:
      return <><h3 className="big">Meddelanden</h3>{e.lesson === 3 || L.start ? <p className="empty">Inga meddelanden.</p> : <div className="group"><button className="row" {...t(`sms`)}><span className="person"><PERSON /></span><span><strong>{L.from}</strong><small>{L.preview}</small></span><CHEV /></button></div>}</>;
    case `contacts`:
      return <><h3 className="big">Kontakter</h3><div className="group">{PEOPLE.map((e, n) => (n > 2) === !!L.start && <button key={n} className="row" {...t(`contact`, n)}><Avatar index={n} /><span><strong>{e.name}</strong></span><CHEV /></button>)}</div></>;
    case `browser`:
      return <><h3 className="big">Webbläsare</h3><h4>Dina bokmärken</h4><div className="group">{SITES.map((e, n) => (n > 1) === !!L.start && <button key={n} className="row" {...t(`site`, n)}><Avatar index={[0, 2, 3, 4][n]} /><span><strong>{e.name}</strong><small>{e.domain}</small></span><CHEV /></button>)}</div></>;
    case `sender`:
      return <><div className="profile"><span className="person large"><PERSON /></span><h3>{L.from}</h3><p>Avsändare av sms:et</p></div><div className="group"><div className="fact"><small>Nummer</small><strong>{L.number}</strong><small>Finns inte i dina kontakter</small></div></div><button className="phone-btn light" {...t(`unknown`)}><PHONE />Ring avsändaren</button>{note}</>;
    case `contact`: {
      let n = PEOPLE[a];
      return <><div className="profile"><Avatar index={a} large /><h3>{n.name}</h3><p>Sparad kontakt</p></div><div className="group"><div className="fact"><small>Nummer</small><strong>{n.number}</strong></div>{e.lesson === 1 && a === 1 && e.read && <div className="fact other"><small>Numret i sms:et</small><strong>{L.number}</strong></div>}</div><button className="phone-btn" {...t(`call`)}><PHONE />Ring {n.name}</button>{note}</>;
    }
    case `ringing`:
      return <><Ringing /><div className="call-top"><div className="call-icon ringing"><CallIco size={27} /></div><h3>Okänt nummer</h3><p>Ringer …</p></div><div className="call-actions pair"><button className="phone-btn reject" {...t(`decline`)}><EndIco />Avböj</button><button className="phone-btn accept" {...t(`answer`)}><PHONE />Svara</button></div></>;
    case `call`:
    case `incoming`: {
      let r = n === `incoming`;
      return <><div className="call-top"><div className="call-icon"><CallIco size={27} /></div><h3>{r ? `Okänt nummer` : PEOPLE[a].name}</h3><p>Påhittat samtal</p></div>{r ? <Caller /> : <div className="speech"><p>”{a === L.contact ? L.reply : `Hej! Jag kan inte svara just nu. Försök gärna igen senare.`}”</p></div>}<div className="call-actions">{r && <button className="phone-btn glass" {...t(`idRequest`)}><FINGER />Öppna Mitt ID</button>}<button className="phone-btn reject" {...t(`hangup`)}><EndIco />Lägg på</button></div></>;
    }
    case `link`:
      return <><h3 className="big">Länkens adress</h3><div className="group"><div className="fact other"><small>Adressen i sms:et</small><strong>tallpost<mark className="wrong">-boka</mark>.example</strong></div><div className="fact"><small>Ditt sparade bokmärke</small><strong>tallpost.example</strong></div></div>{note}</>;
    case `fake`:
      if (e.pick) return <><div className="url-bar"><GLOBE /><span>{L.url}</span></div><div className="page"><h3 className="site-name">{e.lesson === 4 ? <ZapIco /> : <BoxIco />}{L.from}</h3><p>{L.fake[0]}</p></div><Panel feedback={e.feedback}><button className="phone-btn" {...t(`go`)}>Gå vidare</button></Panel></>;
      return <><div className="url-bar"><GLOBE /><span>{L.url}</span></div><div className="page"><h3 className="site-name">{e.lesson === 4 ? <ZapIco /> : <BoxIco />}{L.from}</h3><p>{L.fake[0]}</p><button className="phone-btn" {...t(`danger`)}>{L.fake[1]}</button><button className="phone-btn light" {...t(`closeFake`)}>Stäng sidan</button></div></>;
    case `site`:
    case `account`: {
      let r = SITES[i], o = [<ZapIco />, <BoxIco />, <BookIco />, <SHIELD />][i];
      return <><div className="url-bar"><SHIELD /><span>{r.domain}</span></div>{n === `site` ? <div className="page"><h3 className="site-name">{o}{r.name}</h3><p>{r.plain ? `Välkommen!` : `Välkommen till Mina sidor`}</p><button className="phone-btn" {...t(`account`)}>{r.page}</button></div> : <><h3 className="big">{r.page}</h3><div className="group"><div className="fact"><small>{r.item}</small><strong className={r.plain ? `` : `positive`}>{!r.plain && <OkIco />}{r.status}</strong><small>{r.text}</small></div></div>{e.feedback && <Panel feedback={e.feedback}>{e.lesson !== 0 && <button className="phone-btn" {...t(`judge`)}>Gå vidare</button>}</Panel>}</>}</>;
    }
    case `id`:
    case `details`:
      return <><h3 className="big">Mitt ID</h3>{e.lesson === 3 && e.step === 1 && !e.denied ? <><Request kind="Underskrift hos" name="Norrviks Spar" text={n === `details` ? `Överföring till Tallbacka Handel` : void 0} amount={n === `details` ? `12 500 kr` : void 0} />{n === `id` ? <button className="phone-btn" {...t(`details`)}>Visa detaljer</button> : <Choose title="Vad gör du?" kind="id"><div className="two"><button {...t(`approve`)}><FINGER />Skriver under</button><button {...t(`deny`)}><XIco />Avvisar</button></div></Choose>}</> : <p className="empty">Inga väntande ärenden.</p>}</>;
    case `idDone`:
      return <><h3 className="big">Mitt ID</h3><p className="empty">Inga väntande ärenden.</p><Panel feedback={e.feedback}><button className="phone-btn" {...t(`judge`)}>Gå vidare</button></Panel></>;
  }
}
function c5(e) {
  let { s: t } = e,
    n = t5(e),
    r = y.useRef(null),
    i = y.useRef(!0);
  y.useLayoutEffect(() => { (i.current || r.current?.focus({ preventScroll: !0 }), (i.current = !1)); }, [t.screen, t.step, t.order.length, !!t.pick]);
  let seen = y.useRef(t.feedback);
  y.useEffect(() => { (t.feedback !== seen.current && t.feedback?.kind === `good` && t.feedback.badge && cheer(), (seen.current = t.feedback)); }, [t.feedback]);
  let nav = !t.pick && !(t.screen === `ai` && (t.step === 0 || mx[t.lesson].site === void 0)) && !(t.screen === `sms` && t.step === 0) && ![`home`, `ringing`, `incoming`, `call`, `judge`, `idDone`].includes(t.screen) && !(t.lesson === 0 && t.step === 1 && t.screen === `sms`),
    dark = t.screen === `ringing` || t.screen === `call` || t.screen === `incoming`,
    grey = ![`sms`, `judge`, `fake`, `site`, `home`].includes(t.screen) && !dark;
  return (
    <section className="phone" aria-label="Övningsmobil">
      <div className={`display ` + (t.screen === `home` ? `wallpaper` : dark ? `on-call` : grey ? `grey` : ``)}>
        <div className="phone-status" aria-hidden>09:41 <span className="camera" /><span className="flex gap-1"><C8 /><WifiIco /><BatIco /></span></div>
        <div key={t.screen} data-speak className={`phone-view s-` + t.screen} ref={r} tabIndex={-1} role="group" aria-label="Mobilens skärm"><Screen s={t} bind={n} act={e.act} /></div>
        {nav && (
          <div className="phone-nav" data-speak>
            {t.history.length > 0 && <button {...n(`back`)}><BackIco /> Bakåt</button>}
            <button {...n(`home`)}><HomeIco /> Hem</button>
          </div>
        )}
        <span className="home-line" aria-hidden />
      </div>
    </section>
  );
}
/* ===== Slut på lektionerna ===== */
