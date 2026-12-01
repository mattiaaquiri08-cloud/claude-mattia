# Istruzioni per Claude

Questo file viene letto all'inizio di ogni sessione. È la memoria permanente del progetto:
tutto ciò che deve valere sempre va scritto qui.

## Lingua

- Rispondi sempre in italiano.
- Rivolgiti sempre all'utente chiamandolo "signore".

## Creazione di siti e interfacce: usa 21st

Quando ti viene chiesto di creare un sito, una pagina o un componente UI, usa le skill di 21st:

1. **`21st-ui-explore`** — se la direzione visiva non è decisa, proponi prima alcune varianti.
2. **`21st-ui-build`** — per costruire le pagine partendo dai componenti del catalogo 21st.
3. **`21st-cli-use`** — per cercare (`21st search`) e installare (`21st add`) i componenti.
   Cerca sempre nel catalogo prima di scrivere un componente da zero.
4. **`21st-ui-review`** — alla fine, controlla accessibilità, responsive e coerenza.

Insieme a 21st usa anche queste skill del profilo:
- **`design-taste-frontend`** — sempre, per landing page, portfolio e restyling: fai la "design read",
  imposta i tre parametri ed evita i cliché da sito generato dall'AI.
- **`redesign-existing-projects`** — quando si migliora un sito già esistente.
- Skill di stile, solo se l'utente chiede quello stile: `minimalist-ui`, `high-end-visual-design`,
  `industrial-brutalist-ui`, `gpt-taste`.
- **`motion-animations`** — per tutte le animazioni usa Motion (ex Framer Motion): `npm install motion`,
  import da `motion/react`, mai `framer-motion` nei progetti nuovi.
- **`full-output-enforcement`** — scrivi sempre il codice completo, senza segnaposto.
- **`web-design-guidelines`** — alla fine, controlla i file con le linee guida di Vercel.
- Non usare `design-taste-frontend-v1` (versione vecchia, in conflitto con la principale) né le
  skill che generano immagini (`imagegen-frontend-*`, `image-to-code`, `brandkit`): qui non
  è possibile generare immagini.

Account e limiti (piano free):
- La chiave API è nella variabile d'ambiente `API_KEY_21ST` (non scriverla mai nel codice o nei commit).
- La ricerca nel catalogo è illimitata.
- Il download del codice dei componenti (`21st get` / `21st add`) è limitato a **2 al giorno**:
  usali per i componenti più importanti (es. hero, pricing) e scrivi il resto ispirandoti ai
  risultati della ricerca. Controlla la quota con `npx @21st-dev/cli usage`.
- La generazione AI di 21st (`21st generate`) **non è attiva**: non usarla.

## Come mantenere la memoria

Alla fine di ogni attività, se hai imparato qualcosa che vale anche per il futuro, aggiorna
la sezione "Preferenze e lezioni apprese" qui sotto e fai il commit insieme al resto del lavoro:
- preferenze dell'utente (stile, colori, tecnologie, modo di lavorare);
- decisioni prese sul progetto e il loro motivo;
- errori commessi e come evitarli.

Tieni le voci brevi e concrete; aggiorna o elimina quelle superate invece di accumularle.

## Preferenze e lezioni apprese

- Per i siti si usano le skill e i componenti di 21st, più le skill di design del profilo (vedi sopra).
- Semplicità e complessità: 50 e 50. Proponi la soluzione più adatta, ma se è complessa
  offri anche un'alternativa semplice e lascia scegliere all'utente.
- Rete: l'utente ha abilitato Treatwell e Google. Servono i domini con l'asterisco
  (`*.treatwell.it`, `*.treatwell.net`, `*.google.com`, `*.googleusercontent.com`): il dominio
  nudo da solo non basta. Chromium di Playwright non si fida del certificato del proxy: per Google
  Maps usare curl (la risposta `search?tbm=map&pb=...` contiene valutazione, orari, recensioni).
- Exotique & Estetique: i prezzi del sito vengono dal listino cartaceo del centro (foto del 24/10/2026),
  non da Treatwell (lì il 10.00 nel JSON-LD è un segnaposto). Il sito sarà pubblicato su Cloudflare.
- Dominio: Naomi ha scelto un dominio nuovo, exotiqueestetique.com (libero al 25/10/2026), da
  registrare su Cloudflare con un account a nome suo; il vecchio .it di Marco va lasciato scadere.
  L'email usata da Naomi è exotiqueestetique.roma@yahoo.com (Yahoo, non dipende dal dominio).
- Sito Exotique & Estetique in `exotique-estetique/`: tutti i contenuti in `src/content.ts`;
  i dati non verificati restano `null` e il sito li gestisce senza inventare nulla.
  Dati verificati il 3/10/2026 (Google Maps e Treatwell), con fonte indicata nel file.
- Con Motion, `whileInView` va messo su un contenitore non mascherato: un elemento traslato
  dentro un `overflow-hidden` non risulta mai visibile e l'animazione non parte.
- Treatwell per Exotique & Estetique non funziona: niente link né recensioni Treatwell sul sito
  (le foto del centro dai profili pubblici si possono usare). La foto di Naomi è quella fornita
  dall'utente il 25/10/2026 (`real/naomi.webp`, al lavoro con il laser); non usarne altre.
- Exotique & Estetique: in sospeso la scelta di Naomi tra sito nuovo (messo online gratis, paga solo
  la manutenzione 300/450 €) e manutenzione del suo vecchio sito. Il preventivo PDF va bene per
  entrambi i casi (`exotique-estetique/scripts/preventivo.py`).
- Bozze da mandare al cliente: file HTML unici offline (`npm run bozze` in `exotique-estetique/`),
  una versione PC e una smartphone con cornice di telefono. Preferenza dell'utente.
- Link pubblici alle bozze: il repository è pubblico, quindi si usa
  `https://rawcdn.githack.com/mattiaaquiri08-cloud/claude-mattia/<SHA-commit>/consegna/<file>.html`
  (serve l'HTML correttamente; nuovo SHA a ogni aggiornamento). Gmail e Drive via connettore non
  possono allegare file di qualche MB: mandare i link, non gli allegati.
- Non mandare email all'utente (né a emailpergiocare08@gmail.com né ad altri indirizzi) se non lo chiede
  esplicitamente in quel momento: i link aggiornati vanno solo in chat.
- Exotique & Estetique: font dei titoli DM Serif Display (scelto il 25/10/2026; scartati Bodoni Moda e
  Cormorant Garamond). Un solo peso 400. Per scegliere i font: tavole con la hero vera in 5-6 font.
  Sui prezzi tenere `lining-nums` accanto a `tabular-nums`.
- Palette Exotique & Estetique: «nude e rosa antico» (crema #F7F1EB, cacao #3B2C27, accento #9E5A55,
  rosa cipria #D99A93 su scuro), scelta il 25/10/2026; nero e rosso non piacevano. Le variabili
  CSS si chiamano ancora `lacca`/`night`. Per proporre palette: tavole con screenshot del sito vero.
- `exotique-estetique/DESIGN.md` (skill `stitch-design-taste`) descrive il sistema di design del sito
  attuale: va seguito e aggiornato quando cambiano colori, font o componenti.
- Sezione «I lavori di Naomi» (`Works.tsx`, foto in `assets/photo/lavori/`, fornite dal centro il
  25/10/2026). Le immagini mandate mentre lavoro non arrivano su disco: chiedere di rimandarle.
- Social: Facebook e Instagram (`instagram.com/exotiqueestetique`, dato dall'utente) in `content.ts`;
  icone nell'header (da 360 px in su), nel menu mobile, nei contatti e in fondo. Mai salvare o usare password ricevute in chat.
- Galleria «Le stanze del centro»: foto dei locali fornite dall'utente il 25/10/2026 in
  `assets/photo/locali/` (sala, cabine, pedicure, unghie, smalti, attesa, lavatesta), più l'ingresso con l'insegna (foto
  nuova del 25/10/2026). Tolta la foto «vetrate»: non era questo centro.
  L'utente ne manderà altre.
- Hero su smartphone: l'utente la trovava confusionaria; ora centrata, titolo su una riga e due pulsanti
  affiancati («Prenota ora», «I trattamenti»). In Tailwind v4 `max-[359px]:` non batte `max-md:`: serve `!`.
  Velo uniforme sulla foto, descrizione solo da tablet. Tenerla essenziale.
- Prodotti usati: `business.brands` in `content.ts` (OPI smalti, Clear System tinta capelli, Sea of Life
  Mar Morto viso e corpo; nomi confermati dall'utente),
  mostrati nel blocco «Il centro». Aggiungere altri marchi solo se l'utente li conferma.
- SEO: `npm run build` fa anche `scripts/prerender.mjs` (HTML già renderizzato in dist/index.html,
  JSON-LD BeautySalon con listino da `content.ts`, robots.txt, sitemap.xml). Dominio nel codice:
  `https://exotiqueestetique.com` (canonical, og, sitemap). Le bozze hanno `noindex`. Niente
  aggregateRating nel JSON-LD (Google non mostra stelle per recensioni del proprio sito).
  Title con il nome per primo; `alternateName` (anche «Exotic Estetique/Estetiche») e schema WebSite
  per le ricerche del nome. Il primo posto non si può garantire: contano scheda Google e Search Console.
- Revisione utente 27/10/2026: splash ridotta a ~1,5 s e solo alla prima visita; ordine sezioni
  Hero → Trattamenti (con «da X €» in ogni voce) → Prezzi → Il centro → resto; voce menu «Prezzi».
  Prenotazione: trattamento + giorno + orario, invio WhatsApp/email (niente backend: la conferma
  la dà Naomi). Interventi mirati, non stravolgere il progetto.
- Laser a diodo 14,90 € è a **zona piccola** (baffetto, sottomento o ascelle), precisato il 30/11/2026:
  `highlights.laser.unit`/`zones` in `content.ts`, anche nelle grafiche social.
- Testi di Naomi (28/10/2026): in `content.ts` `naomiStory`, `naomiValues`, `naomiQuote` e i campi
  `intro`/`quote`/`caution` del laser. Riassunti fedeli in prima persona, senza emoji; precauzioni
  del laser sempre visibili. «Prenota una consulenza» in fondo alla sezione Naomi.
- Pubblicazione: per Cloudflare Pages «caricamento diretto» si manda lo zip del contenuto di
  `dist/` (dopo `npm run build`). Online dal 19/11/2026 su `exotique-estetique.pages.dev` (progetto
  `exotique-estetique` sull'account Cloudflare di Naomi); dominio exotiqueestetique.com comprato lì.
  Dominio collegato e attivo (www e senza www, http→https) dal 19/11/2026. L'HTML online differisce
  da `dist/index.html` solo per l'«Email Obfuscation» di Cloudflare (script sullo stesso dominio, ok).
  `public/404.html`: senza, Cloudflare Pages risponde agli indirizzi inesistenti con la home (200).
  Search Console verificato (account Google dell'utente); sitemap da inviare come `sitemap.xml`.
  Verifica: `curl` del sito e diff con `dist/index.html`; DNS via cloudflare-dns.com/dns-query. Script Playwright nello scratchpad: importare da
  `$(npm root -g)/playwright/index.mjs` (lo scratchpad si svuota tra le sessioni).
- Privacy (4/11/2026): informativa in `Privacy.tsx` (apertura con `#privacy`), dati in `legal` di
  `content.ts`: ditta individuale «Nail's Time di Colletta E.O.», P. IVA 09633771002 (in fondo alla
  pagina e nel JSON-LD), PEC ancora null.
  Niente banner: solo storage tecnico. Volti delle clienti sempre oscurati nelle foto (preferenza dell'utente). Mai aggiungere
  analytics, mappe incorporate, font esterni o pixel senza consenso e informativa aggiornata.
- Social: post mensile identico IG/FB preparato da me e pubblicato dall'utente via Meta Business Suite
  (non accedere mai agli account). Attività programmata «Post mensile Exotique & Estetique» il 1° del
  mese alle 8:37 (Europe/Rome). Primo post (19/11/2026): annuncio del sito online, foto della sala.
  Grafiche social: `exotique-estetique/scripts/social/black-friday.mjs` e `laser.mjs` (HTML→JPG 1080x1350 con
  Playwright, font incorporati in base64; output in `consegna/social/`). Sconti sempre da confermare.
  Carosello unico di dicembre `black-friday-laser-1..7.jpg` (5 promo BF + 2 slide laser): lo crea
  `black-friday.mjs`, che richiama `laser.mjs --carosello`.
  Post di metà dicembre «Pronte per le feste»: `scripts/social/natale.mjs` → `natale-feste.jpg`.
  Foto profilo: `scripts/social/profilo.mjs` (3 proposte 1080x1080: monogramma E&E, nome, solo &),
  con la «&» dritta come sul sito. Scelta dell'utente (30/11/2026): monogramma E&E su cacao
  (`consegna/social/profilo-monogramma.jpg`).
- Trattamenti: niente foto (tolte su richiesta sia su PC sia su smartphone); elenco a tutta larghezza.
- La skill `design-taste-frontend` non è più installata (è nel cestino delle skill): se serve,
  chiedere all'utente di reinstallarla.
- Mobile: un elemento più largo dello schermo allarga tutta la pagina; provare 320, 360, 390 px e
  controllare che `innerWidth` resti uguale alla larghezza. Non passare `hidden` a un componente che
  ha già `inline-flex` (vince inline-flex): avvolgerlo in un `div hidden md:block`.
