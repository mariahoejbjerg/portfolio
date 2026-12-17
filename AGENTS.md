# AGENTS.md – Portfolio | Maria Højbjerg

## 1. Projektbeskrivelse

- Projektet er Maria Højbjergs personlige portfolio som multimediedesignstuderende på Zealand.
- Formålet er at præsentere projekter, kompetencer, interesser og kontaktoplysninger gennem et personligt, visuelt og brugervenligt website.
- Portfolien har et legende visuelt univers med blandt andet ringbind, billedrammer, en magnettavle, afrivningssedler og en analog telefon.
- Hjemmesiden skal fungere på desktop, tablet og mobil.
- Implementeringen foregår i det eksisterende projekt i PhpStorm med hjælp fra Codex.
- **Den vigtigste regel er at implementere det eksisterende Figma-design – ikke at redesigne det.**

## 2. Figma – den primære designreference

Figma-fil:
https://www.figma.com/design/k3GAfg4TY62rsVlcRlA7b1/PORTFOLIO?node-id=0-1&p=f&m=draw

- Brug Figma MCP til at undersøge designet, før der skrives eller ændres kode.
- Siden **`Portfolio`** er den primære reference for de færdige websider.
- Undersøg især de relevante frames, herunder `Desktop - Portfolio`, `Desktop - Projekter`, `Desktop - Om mig` og `Desktop - Kontakt`, samt deres eventuelle mobile modstykker.
- Siden **`Elementer`** kan bruges til at finde originale grafikdele, komponenter og designressourcer.
- Siden **`Legeplads`** må kun bruges til at undersøge eller hente et element, når det tydeligt er aftalt, at netop dette element er godkendt. Brug ikke eksperimenter og gamle testversioner som reference for færdige sider.
- Undersøg faktiske farver, fonte, størrelser, afstande, billeder, lag, komponenter, states og prototypelinks i Figma.
- Brug de originale grafiske elementer og assets fra designet, hvor det er muligt.
- Hvis et nødvendigt design eller en mobilframe mangler, skal du gøre opmærksom på det. **Opfind ikke en ny visuel løsning uden godkendelse.**
- Brugerens aktuelle, konkrete instruktioner har forrang ved konflikt med tidligere designvalg.
- Ændr ikke selve Figma-filen som led i kodningen, medmindre det bliver udtrykkeligt bedt om.

## 3. Projektets nuværende status og arbejdsgang

- Undersøg først de eksisterende filer og mapper i PhpStorm-projektet. Antag ikke, at projektet er tomt.
- Læs denne `AGENTS.md`, før du begynder på en implementeringsopgave.
- Bevar eksisterende velfungerende kode, assets, filer og konfiguration.
- Opret kun de filer og mapper, som er nødvendige for den konkrete opgave.
- Begynd med en kort analyse af den relevante Figma-side og en oversigt over planlagte ændringer.
- **Implementér én side eller én afgrænset sektion ad gangen, efter hvad brugeren har bedt om.**
- Hvis der er bedt om en plan først, så stop efter planen og afvent godkendelse, før der kodes.
- Når en sektion eller side er implementeret, skal du kontrollere den, beskrive ændringerne og afvente godkendelse, før du fortsætter til næste større del.
- Udfør ikke en komplet omskrivning af portfolien uden udtrykkelig tilladelse.

## 4. Teknologier og kode

- Brug primært **HTML5, CSS3 og vanilla JavaScript**.
- Brug semantisk HTML og moderne CSS, især Flexbox, Grid og media queries.
- Brug CSS til præsentation, transitions og enkle animationer; JavaScript til adfærd, der faktisk kræver det.
- Tilføj ikke React, Vue, Angular, Tailwind, Bootstrap eller andre frameworks og afhængigheder uden godkendelse.
- Følg den eksisterende filstruktur og navngivning frem for at oprette en parallel struktur.
- Hold kode overskuelig, genbrugelig og nem at arbejde videre med.
- Skriv tekniske navne, klasser, variabler, funktioner og kodekommentarer på engelsk.
- Bevar hjemmesidens danske tekst og skriv svar til brugeren på dansk.
- Gem ikke adgangskoder, tokens eller API-nøgler i frontendkode.

## 5. Sidernes struktur og indhold

- Implementér de sider og sektioner, som fremgår af de godkendte Figma-frames.
- Den nuværende desktopstruktur omfatter blandt andet:
  - **Portfolio/forside:** Hero, projektsektion med ringbindskarrusel, dekorativ ordstribe, kort Om mig-sektion, kontaktområde og footer.
  - **Projekter:** Præsentation af projekter og relevante projektvisninger.
  - **Om mig:** Personlige oplysninger, interesser og kompetencer vist i designets egne grafiske elementer.
  - **Kontakt:** Kontaktinformation og navigation efter Figma.
- Dette er en oversigt, ikke en tilladelse til at tilføje manglende indhold. Figma bestemmer den præcise struktur.
- Opfind ikke nye projekter, biografiske oplysninger, billeder, social media-links eller kontaktoplysninger.
- Bevar sidernes indbyrdes navigation og eksisterende fælles elementer.

## 6. Visuel præcision

- Match Figma så tæt som muligt i farver, typografi, linjeafstand, grid, margin, padding, proportioner og billedbeskæring.
- Bevar portfoliens karakteristiske visuelle identitet, herunder de mørke bordeaux nuancer, lyse blå nuancer og cremefarvede detaljer, **men hent de præcise værdier fra Figma**.
- Bevar de originale fontfamilier og den håndskrevne navnegrafik. Erstat ikke disse med løst lignende standardfonte.
- Genbrug originale billedrammer, ringbind, etiketter, telefon, ledning, magnettavle og afrivningssedler som faktiske assets eller velstrukturerede CSS-/SVG-elementer, der matcher Figma.
- Undlad at forenkle særlige grafiske detaljer til generiske bokse, ikoner eller rektangler, hvis de originale elementer kan genbruges.
- Tilføj ikke egne gradients, skygger, afrundinger eller dekorative detaljer uden belæg i designet.
- Små tekniske ændringer for tilgængelighed og responsivitet er tilladt, hvis det visuelle udtryk bevares.

## 7. Responsivt design

- Hjemmesiden skal fungere på **mobil, tablet og desktop**.
- Brug eksisterende godkendte mobile og desktop-frames, når de er tilgængelige.
- Der kan mangle eller være ufærdige mobildesigns; spørg, hvis en væsentlig mobilopsætning ikke kan udledes sikkert af et godkendt design.
- Mobilversionen må ikke være en ren nedskalering af desktop. Tilpas placering, skala, tekstflow og afstande, så indholdet forbliver læsbart og brugbart.
- Bevar rækkefølgen af sektioner, medmindre Figma eller brugeren angiver andet.
- Undgå utilsigtet vandret scrolling, afklippede elementer, ulæselige mapper og overlappende tekst.
- Vælg breakpoints ud fra layoutets behov, og test skærmstørrelser mellem de viste Figma-frames.
- Både touch, mus og tastatur skal kunne bruges til navigation og relevante kontroller.

## 8. Særlige komponenter og interaktioner

### Ringbindskarrusel og projekter
- Undersøg Figma-komponenter, varianter og prototypens tilstande, før karrusellen implementeres.
- Bevar ringbindenes farver, forside/ryg, etiketter, visuelle dybde og indbyrdes proportioner.
- Navigationspile og eventuel rotation skal fungere som tilsigtet, når funktionaliteten implementeres.
- Et ringbind, der åbner en projektvisning, skal have forståelig navigation tilbage til projektoversigten.
- Links til færdige projekter skal bruge de korrekte adresser; opfind ikke links.
- Brug ikke tunge 3D-biblioteker uden godkendelse, hvis designet kan implementeres med CSS og JavaScript.

### Telefon og øvrige grafiske elementer
- Bevar telefonens karakteristiske udseende og forbindelsen mellem sektionerne, når den indgår i det godkendte design.
- Undgå, at ledningen blokerer links, tekst eller andre interaktive elementer.
- Bevar billedrammer, magnettavle, afrivningssedler og lignende elementer, når de indgår i den relevante Figma-frame.
- Gør dekorative elementer ikke-interaktive, medmindre Figma eller brugeren tydeligt definerer en handling.

### Navigation
- Implementér korrekt navigation mellem Portfolio, Projekter, Om mig og Kontakt efter Figma.
- Mobilmenuen skal være betjenelig, når den implementeres.
- Undgå links og knapper, som ser aktive ud, men ikke udfører en handling.
- Brug links til navigation og knapper til handlinger.

## 9. Semantisk HTML, SEO/GEO og WCAG

- Brug **én primær `h1` pr. side**, når det passer til sidens indhold, og en logisk rækkefølge af `h2`, `h3` osv.
- På forsiden er `PORTFOLIO` en naturlig `h1`; `MINE PROJEKTER`, `MØD MIG` og `KONTAKT` kan være `h2`.
- Det håndskrevne navn og ordstriben behøver ikke at være selvstændige overskrifter, hvis de fungerer dekorativt.
- Brug `header`, `nav`, `main`, `section`, `article` og `footer`, når deres semantiske betydning passer.
- Brug `a` til links, `button` til handlinger og `small` til mindre oplysninger som copyright.
- Brug meningsfulde `alt`-tekster til billeder, der formidler information; dekorative billeder kan have tom `alt`.
- Sikr synlige fokusmarkeringer, tastaturnavigation, beskrivende linktekster og tilstrækkelig kontrast.
- Overhold relevante **WCAG 2.2 AA**-principper så vidt muligt; gør opmærksom på væsentlige problemer i Figma i stedet for at skjule dem.
- Tag hensyn til `prefers-reduced-motion` ved store animationer og karruseller.
- Giv siderne beskrivende `title`, relevant `meta description`, korrekte overskrifter, interne links og struktureret, forståeligt tekstindhold.
- Brug præcise, naturlige projektbeskrivelser, så indholdet også er forståeligt for søgemaskiner og AI-baseret søgning (SEO/GEO). Opfind ikke fakta for at forbedre SEO.

## 10. Assets og performance

- Prioritér originale billeder, ikoner og SVG'er fra Figma eller projektets eksisterende assetmappe.
- Bevar billedproportioner og beskær som vist i designet.
- Optimér billeder til web, og undgå unødvendigt store filer uden at gå væsentligt på kompromis med billedkvaliteten.
- Brug passende billedformater og `loading="lazy"` på ikke-kritiske billeder, når det giver mening.
- Sørg for, at skrifttyperne indlæses korrekt, og undgå unødvendige eksterne scripts.
- Hvis et specifikt asset ikke kan hentes, så oplys hvilket i stedet for at udskifte det uden godkendelse.

## 11. Test og kvalitetssikring

Efter hver afgrænset implementering:

1. Kontrollér HTML- og CSS-syntaks samt eventuel JavaScript-syntaks.
2. Kontroller, at navigation, links, knapper og eventuelle animationer virker som specificeret.
3. Sammenlign det faktiske resultat visuelt med relevante Figma-frames, når browser- og Figma-værktøjer er tilgængelige.
4. Kontroller mobil, tablet og desktop, herunder at intet overlapper utilsigtet.
5. Kontroller billedindlæsning, fonte, overskriftshierarki, kontrast, fokus og tastaturbetjening.
6. Kontroller, at tidligere godkendte sektioner stadig fungerer.
7. Ret fejl, der er opstået som følge af ændringerne.
8. Beskriv eventuelle kendte afvigelser, manglende assets og tests, der ikke kunne udføres.

Påstå aldrig, at noget er testet, fungerende eller identisk med Figma, hvis det ikke faktisk er kontrolleret.

## 12. Kommunikation med brugeren

- Svar på **dansk**, kort og konkret.
- Forklar, hvad du ændrede, og hvilke filer der blev berørt.
- Fortæl, hvilke Figma-frames eller komponenter der blev brugt som reference.
- Angiv udførte tests og relevante begrænsninger.
- Spørg kun om afgørende oplysninger, som hverken fremgår af Figma, kode eller brugerens instruktioner.
- Fortsæt ikke automatisk til næste store sektion eller side uden godkendelse, når der er aftalt trinvis implementering.

## 13. Begrænsninger

- Redesign ikke portfolien på eget initiativ.
- Ændr ikke Figma eller eksisterende godkendt design uden udtrykkelig anmodning.
- Opfind ikke indhold, interaktioner, projekter, kontaktoplysninger eller eksterne links.
- Tilføj ikke backend, database, login, betaling eller andre systemer uden direkte anmodning.
- Udskift ikke projektets teknologistack uden tilladelse.
- Undgå destruktive filændringer og unødvendig kodeomskrivning.
- **Figma og brugerens konkrete instruktioner er styrende; eksisterende, fungerende kode skal respekteres.**
