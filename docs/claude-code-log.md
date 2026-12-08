# Claude Code log

## 2026-12-08: feat: let readers enlarge the home page screenshots
**Prompt**: make every image on the home page enlargeable
**File toccati**: src/components/ImageZoom.astro (new), src/components/WhatYouCanDo.astro, src/pages/index.astro, docs/claude-code-log.md
**Esito**: ✅ completed on branch site-alive-3-2 (build green; 4 images with data-zoom; hero keeps its own lightbox; logos excluded; not pushed)
**Nome del documento prompt**: 2026-12-08 (chat request, no prompt file)

## 2026-12-08: feat: refresh the site for Jjodel 3.2
**Prompt**: make the site read as active and current: truth fixes, dated activity with releases, 3.2 screenshots, new capability rows, teaching and citation updates, Atom feed and sitemap
**File toccati**: see docs/prompts/claude_2026-12-08_1310_prompt_site_alive_3_2.md
**Esito**: ✅ completed on branch site-alive-3-2 (build green; no em dashes in dist; not pushed)
**Nome del documento prompt**: 2026-12-08 13:10

## 2026-12-05: docs: add PISAI project to activity and partners
**Prompt**: add the EU project PISAI (Erasmus+, grant 101333738, TU Wien coordinator, Dec 2026 to Nov 2029) to jjodel.io
**File toccati**: src/content/activity/pisai.md, src/components/Partners.astro, docs/claude-code-log.md
**Esito**: ✅ completato (build verde; voce visibile in home e in /activity/)
**Nome del documento prompt**: 2026-12-05 19:45

## 2026-11-02: docs: Jjodie panel, Refactorings e Templates nella lista della 3.1

**Prompt**: elencare esattamente cosa c'e' di nuovo in 3.1
**File toccati**: src/pages/whats-new.astro, docs/claude-code-log.md
**Esito**: ✅ completato su `main`; build verde
**Note**: la lista ora copre quanto e' in produzione dalla PR #195; il generatore di codice, spento di default, resta fuori
**Nome del documento prompt**: 2026-11-02 22:21

## 2026-10-18: feat: Jjodel 3.1 sul sito, preparato su branch per il rilascio del 19 ottobre

**Prompt**: banner, modale, pagina What's New e card Craft viewpoints aggiornati alla 3.1; Fase A su `release-3-1`, merge su GO dopo il deploy dell'app
**File toccati**: src/components/ReleaseBanner.astro, src/components/Announcement.astro, src/pages/whats-new.astro, src/components/WhatYouCanDo.astro, docs/claude-code-log.md
**Esito**: ✅ Fase A completata su `release-3-1` (tre commit di codice più questo log); copy del prompt usata alla lettera, `dismissKey` del modale `announcement-v31`. Build verde (Astro 4, node 22). In dist: trattini lunghi 0 su index e whats-new, "Jjodel 3.0" assente dalla home e presente una sola volta in /whats-new/ (titolo della sezione 3.0). Screenshot a 1280 e 375 px: griglie a due colonne su desktop e una su mobile, /whats-new/ senza scroll orizzontale. Nessun link nuovo nella sezione Documentation: `jjodel-docs` non ha una pagina sulla simulazione né su Derive viewpoint (la parola compare solo in user-guide/viewpoints.md, già linkata dalla card). Nessun push, `main` intatto
**Note**: la home a 375 px ha uno scroll orizzontale (larghezza 468 px) dovuto alle righe di `WhatYouCanDo.astro` (`.wycd-code`); presente identico su `main`, quindi non introdotto qui e fuori scope. La pagina docs.jjodel.io/whats-new/, linkata come Full changelog, parla ancora della 3.0. Eseguito da Claude via bridge desktop, non da Claude Code
**Correzione 2026-10-18**: tolta la voce Validation dall'elenco della 3.1 e dal sottotitolo e dalla description di /whats-new/, su indicazione di Alfonso (c'era già nella 3.0); le voci della 3.1 sono sette
**Correzione 2026-11-02**: Fase B. Data portata al 27 ottobre 2026 (deploy di produzione della PR #195 di jjodel-frontend); voce Validation ripristinata, le voci tornano otto: il tag 3.0.0 aveva solo Live Validation, la decisione del 2026-10-23 la lascia come novita' della 3.1 in app e CHANGELOG. Eseguito da Claude via bridge desktop
**Nome del documento prompt**: 2026-10-17 16:30

## 2026-09-15 — feat: release day, ogni CTA punta alla 3.0 e i riferimenti alla beta spariscono

**Prompt**: rimuovere tutti i riferimenti alla beta dal sito e sostituirli con la versione ufficiale 3.0 su app.jjodel.io
**File toccati**: src/components/TryJjodelButton.astro, src/components/ReleaseBanner.astro, src/components/Announcement.astro, src/pages/whats-new.astro, docs/claude-code-log.md
**Esito**: ✅ completato su `release-3-0`, preceduto dal merge di `main` (`a001b50`, conflitto risolto solo su questo log, nessun conflitto sotto src/). Due decisioni di Alfonso: lo split button diventa un link singolo ad app.jjodel.io perche' `old.jjodel.io` non risolve (NXDOMAIN verificato il 15/9), e la striscia della home passa al testo statico "Jjodel 3.0 is out" senza countdown. Rimosse anche le due menzioni in prosa di old.jjodel.io (modale e sezione Status di /whats-new/). Build verde con node 18.20.8 via nvm (il node di /usr/local/bin e' il 16 e Astro lo rifiuta). Verifiche su dist: `beta` 0 file, `old.jjodel.io` 0 file, trattini lunghi 0 su index/whats-new/activity/research, `app.jjodel.io` 7 occorrenze e `data-date` 3 in index.html (UpcomingBadge sopravvissuto al merge), badge del modale "Out now", zero residui di `try-jjodel-button__chevron` e `__menu`. Nessun push, `main` intatto
**Note**: `src/lib/release.ts` resta in repo ma ora e' orfano, nessun import lo referenzia; la rimozione e' una decisione separata. Lavoro eseguito da Cowork via bridge desktop, non da Claude Code, quindi senza documento di prompt in docs/prompts/. Restano da ripulire i riferimenti alla beta su docs.jjodel.io (repo `jjodel-docs`): 24 occorrenze nella pagina /whats-new/
**Nome del documento prompt**: 2026-09-15 22:05

## 2026-09-06 — feat: badge "Upcoming" sugli eventi futuri
**Prompt**: badge Upcoming sulle attività con data futura, reso in build e ripulito lato client quando la data passa senza un nuovo build
**File toccati**: src/components/UpcomingBadge.astro (nuovo), src/components/ActivityFeed.astro, src/pages/activity/index.astro, src/pages/research.astro, docs/claude-code-log.md
**Esito**: ✅ completato su `main` (tre commit: componente `43af29c`, wiring, log); build verde; `data-date` in dist limitato a 2026-09-30, 2026-10-07, 2026-10-08 su tutte e tre le pagine, nessuna data del 2025 o precedente; `grep -c "—"` = 0 su dist/index.html, dist/activity/index.html, dist/research/index.html; nessun push
**Nome del documento prompt**: 2026-09-06 17:25

## 2026-09-06 — docs: attività MODELS 2026 e LangDev 2026 nel feed
**Prompt**: due entry nel feed attività: demo Jjodie a MODELS 2026 (7 ottobre) e talk "Domain Knowledge Debt in Metamodeling" a LangDev 2026 (8 ottobre), entrambi di Alfonso Pierantonio a Málaga
**File toccati**: src/content/activity/models-2026-jjodie-demo.md (nuovo), src/content/activity/langdev-2026-domain-knowledge-debt.md (nuovo), docs/claude-code-log.md
**Esito**: ✅ completato su `main` (commit unico); copy dei due file usata alla lettera, tutti i campi accettati dallo schema di config.ts senza adattamenti; build verde, `grep -c "—"` = 0 su dist/index.html, dist/activity/index.html, dist/research/index.html; le due entry sono in testa al feed della home, sopra FAME 2026; nessun push
**Nome del documento prompt**: 2026-09-06 17:07

## 2026-09-06 — feat: release day di Jjodel 3.0 (preparato in anticipo su branch)
**Prompt**: commutazione dei sottodomini (3.0 su app.jjodel.io, 2.x su old.jjodel.io, beta.jjodel.io rimosso), modale e What's New al passato, split button riordinato
**File toccati**: src/components/TryJjodelButton.astro, src/components/Announcement.astro, src/components/ReleaseBanner.astro, src/pages/whats-new.astro, docs/claude-code-log.md
**Esito**: ✅ completato su branch `release-3-0` (partito da `main` a `5fb4ed6`), due commit: CTA `e45655c`, log; build verde, `grep -c "—"` = 0 su dist/index.html e dist/whats-new/index.html, `grep -rl "beta.jjodel.io" dist` vuoto; badge dinamico del modale rimosso e badge tornato statico "Out now"; sezione screenshot opzionale non eseguita (nessun nuovo screenshot nel GO); nessun push, nessun merge: `main` resta intatto fino al 15 settembre
**Nota**: eseguito il 6 settembre su deroga esplicita di Alfonso alla clausola "solo il 15 settembre"; i sottodomini non erano ancora commutati, da verificare prima del merge e del push. Il sottotitolo di /whats-new/ conservava "Jjodel 3.0 will be released on 15 September 2026" nella prima frase, fuori dallo scope del prompt: corretto su richiesta di Alfonso con un terzo commit, la data ora compare solo nella frase di chiusura.
**Nome del documento prompt**: 2026-09-06 14:27

## 2026-09-06 — feat: conto alla rovescia del rilascio 3.0 sulla home
**Prompt**: countdown in giorni verso il 15 settembre 2026, in due punti: badge del modale annuncio e striscia dismissibile in testa alla home
**File toccati**: src/lib/release.ts (nuovo), src/components/Announcement.astro, src/components/ReleaseBanner.astro (nuovo), src/pages/index.astro, docs/claude-code-log.md
**Esito**: ✅ completato (tre commit: helper `155c664`, badge `0d23e01`, striscia `fa2a3b2`; build verde, `grep -c "—" dist/index.html` = 0; test di `daysToRelease`: 2026-09-06T23:30Z → 9, 2026-09-14T00:10Z → 1, 2026-09-15T12:00Z → 0, 2026-09-16T00:00Z → -1; la striscia è montata solo su index.astro, assente dalle altre 7 pagine di dist; nessun push)
**Nome del documento prompt**: 2026-09-06 14:12

## 2026-09-06 — feat: annuncio data di rilascio 3.0 e pulizia repo
**Prompt**: stato pre-rilascio Jjodel 3.0 (15 settembre 2026): modale annuncio con data, pagina /whats-new/ allineata alla What's New dei docs (nove novità), rimozione scaffold annidato
**File toccati**: src/components/Announcement.astro, src/pages/whats-new.astro, jjodel-website/ (rimossa, 22 file), docs/claude-code-log.md
**Esito**: ✅ completato (tre commit: annuncio, rimozione scaffold, log; build verde, zero trattini lunghi in dist/whats-new/index.html e dist/index.html; nessun push)
**Nome del documento prompt**: 2026-09-06 13:46

## 2026-07-16 — nota: commit senza entry di log
**Prompt**: (nessun prompt registrato)
**File toccati**: —
**Esito**: ⚠️ i commit `f26701d` (workflow updated) e `83a0d01` (feat: add What you can do with Jjodel section to home page) sono stati fatti senza la corrispondente entry di log
**Nome del documento prompt**: —

## 2026-04-20 — docs: hide LangDev talk from activity feed
**Prompt**: hide "Real-Time Rooms for Collaborative Modeling" from home feed via draft: true
**File toccati**: src/content/config.ts, src/content/activity/langdev-2025-rooms.md, src/components/ActivityFeed.astro, src/pages/activity/index.astro
**Esito**: ✅ completato (nota: il talk è ancora visibile su /research/ perché la Talks & keynotes section non era nello scope del task; richiede un prompt separato se si vuole nasconderlo anche lì)
**Nome del documento prompt**: 2026-04-20 11:30

## 2026-04-20 — feat: split-button CTA with Current/Beta choice
**Prompt**: add split-button Try Jjodel CTA with dropdown (Current version / Beta 3.0), replacing 3 existing CTAs (toolbar, hero, final)
**File toccati**: src/components/TryJjodelButton.astro, src/components/Nav.astro, src/components/Hero.astro, src/pages/index.astro
**Esito**: ✅ completato
**Nome del documento prompt**: 2026-04-20 11:30

## 2026-04-20 — docs: add FAME 2026 activity entry
**Prompt**: add FAME 2026 summer school talk ("Beyond the Proof of Concept") by Alfonso Pierantonio, Malaga 30 Sep - 2 Oct 2026
**File toccati**: src/content/activity/fame-2026-beyond-proof-of-concept.md
**Esito**: ✅ completato (note: schema non ha campi `event`/`location` distinti, nome evento + sede combinati in `venue`; enum `type` non include `lecture`, fallback a `talk` come da istruzione del prompt)
**Nome del documento prompt**: 2026-04-20 12:55
