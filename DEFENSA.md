# Guia de defensa

Document per explicar el projecte davant del professorat. Les paraules de codi (`fetch`, `DOM`, `aria-pressed`...) són en anglès perquè és el nom tècnic, però les explicacions són en català senzill.

## 1. Com funciona tot, en poques línies

1. El navegador carrega `index.html` i aplica `css/styles.css`.
2. Com que `<script>` està al final del cos, `main.js` s'executa quan la pàgina ja existeix.
3. `start()` comprova que no estem amb `file://` i fa `fetch` dels cinc JSON amb `Promise.all`.
4. Cada JSON es carrega per separat: si un falla, `loadJson()` retorna `null` i només aquella secció mostra un aviso.
5. Les funcions `render...` converteixen les dades en elements del DOM amb `createElement()` i `textContent`.
6. Les seccions buides i els seus enllaços del menú queden amagats amb l'atribut `hidden`.
7. Quan l'usuari toca un filtre, canvia l'estat i `renderProjectList()` repinta només la llista de projectes.

## 2. Què fa cada fitxer

| Fitxer | Funció |
| --- | --- |
| `index.html` | Estructura semàntica: capçalera, menú, seccions buides, peu, skip link, `<noscript>` i aviso de `file://`. |
| `css/styles.css` | Variables de color, disseny mobile-first, Grid de targetes, Flexbox del menú, focus visible i moviment reduït. |
| `js/main.js` | Càrrega de JSON, creació del DOM i lògica dels filtres. És l'únic fitxer JavaScript. |
| `data/profile.json` | Nom, títol, ubicació, paràgrafs, correu, enllaços i CV opcional. |
| `data/skills.json` | Habilitats agrupades per categoria, amb nivell opcional de l'1 al 5. |
| `data/hobbies.json` | Aficions amb `name` obligatori i `description` opcional. |
| `data/projects.json` | Projectes i, de passada, les categories i tecnologies que alimenten els filtres. |
| `data/education.json` | Llistes de formació i certificats. |
| `img/placeholder.svg` | Imatge de mostra local per a fotos o captures que falten. |
| `img/projects/` | Carpeta per a captures reals dels projectes. |
| `img/projects/LlistApp.png` | Captura del projecte Llista de la compra. |
| `img/projects/FreeForWall.png` | Captura del projecte Free For Wall. |
| `files/` | Carpeta opcional per al PDF del currículum. |
| `README.md` | Instruccions d'ús, edició de dades i publicació. |
| `DEFENSA.md` | Aquesta guia. |

## 3. Funcions de `main.js`

| Funció | Què fa | Qui la crida |
| --- | --- | --- |
| `createTextElement()` | Crea un element amb text i classe opcional sense interpretar HTML. | Funcions de pintat i auxiliars. |
| `asArray()` | Torna la llista rebuda, o una llista buida si el valor no és una llista. | `createContactList()`, `renderProfile()`, `createSkillGroup()`, `createProjectDetails()`, `createProjectActions()`. |
| `createLink()` | Crea un enllaç i afegeix seguretat i avís als enllaços externs. | `createContactList()`, `createProjectActions()`, `createEducationItem()`. |
| `createImage()` | Crea una imatge amb `loading="lazy"` i fallback al placeholder. | `createHeroPhoto()`, `createProjectCard()`. |
| `setSectionVisibility()` | Mostra o amaga una secció i el seu enllaç del menú. | `showSectionError()`, `renderContact()`, `renderProfile()`, `renderSkills()`, `renderHobbies()`, `renderProjects()` i `renderEducation()`. |
| `showSectionError()` | Pinta un aviso amb el nom del fitxer i amaga els controls si n'hi ha. | `renderProfile()`, `renderSkills()`, `renderHobbies()`, `renderProjects()`, `renderEducation()`. |
| `loadJson()` | Llegeix un JSON amb `fetch`; si falla, retorna `null`. | `start()`. |
| `createHeroPhoto()` | Crea la figura de la foto només si existeix `photo`. | `renderProfile()`. |
| `createContactList()` | Crea la llista de correu, enllaços i CV. | `renderProfile()`, `renderContact()`. |
| `renderContact()` | Pinta el peu i el mostra només si hi ha contacte. | `renderProfile()`. |
| `renderProfile()` | Pinta nom, títol, ubicació, descripció, foto i contacte. | `start()`. |
| `createLevel()` | Crea cinc punts i el text accessible `Nivell X de 5`. | `createSkillGroup()`. |
| `createSkillGroup()` | Crea un grup d'habilitats amb el seu títol. | `renderSkills()`. |
| `renderSkills()` | Pinta els grups vàlids o un aviso si el JSON no és una llista. | `start()`. |
| `createHobbyItem()` | Crea una targeta d'afició amb nom i descripció opcional. | `renderHobbies()`. |
| `renderHobbies()` | Pinta les aficions vàlides o un aviso si el JSON no és una llista. | `start()`. |
| `isValidProject()` | Comprova els camps obligatoris d'un projecte. | `renderProjects()`. |
| `createProjectDetails()` | Crea `<details>` només si hi ha descripció, equip o participació. | `createProjectCard()`. |
| `createProjectTags()` | Crea la llista d'etiquetes de tecnologies. | `createProjectCard()`. |
| `createProjectActions()` | Crea els enllaços d'una targeta. | `createProjectCard()`. |
| `createProjectCard()` | Crea una targeta completa. | `renderProjectList()`. |
| `renderProjects()` | Guarda els projectes vàlids i prepara els filtres. | `start()`. |
| `normalizeText()` | Passa a minúscules i treu accents per cercar. | `connectSearchAndClear()`, `projectMatchesFilters()`. |
| `uniqueValues()` | Treu valors repetits conservant l'ordre del JSON. | `createFilterButtons()`. |
| `createFilterButton()` | Crea un botó amb `aria-pressed="false"`. | `createFilterButtons()`. |
| `updatePressed()` | Actualitza `aria-pressed` de tots els botons d'un grup. | `connectCategoryButtons()`, `connectTechnologyButtons()`, `connectSearchAndClear()`, `setupFilters()`. |
| `createFilterButtons()` | Crea els botons a partir de categories i tecnologies del JSON. | `setupFilters()`. |
| `connectCategoryButtons()` | Connecta l'esdeveniment de selecció única de categoria. | `setupFilters()`. |
| `connectTechnologyButtons()` | Connecta la selecció múltiple de tecnologies. | `setupFilters()`. |
| `connectSearchAndClear()` | Connecta el cercador i el botó de neteja. | `setupFilters()`. |
| `setupFilters()` | Col·loca els botons i fa el primer llistat. | `renderProjects()`. |
| `projectMatchesFilters()` | Comprova categoria, tecnologies i cerca alhora. | `renderProjectList()`. |
| `renderProjectList()` | Repinta targetes, comptador i missatge de sense resultats. | `setupFilters()` i esdeveniments dels filtres. |
| `createEducationItem()` | Crea una entrada de formació o certificat. | `createEducationList()`. |
| `createEducationList()` | Crea una llista sencera si té entrades vàlides. | `renderEducation()`. |
| `renderEducation()` | Pinta formació i certificats; amaga la secció si està buida. | `start()`. |
| `showFileNotice()` | Mostra l'avis quan la pàgina s'obre amb `file://`. | `start()`. |
| `start()` | Coordina la càrrega dels cinc JSON i crida totes les funcions de pintat. | Última línia de `main.js`. |

## 4. Lògica dels filtres, pas a pas amb un exemple

1. L'estat comença amb `category: ''`, `technologies: []` i `query: ''`. Això vol dir «mostra-ho tot».
2. `createFilterButtons()` llegeix `data/projects.json` i crea el botó `Tots`, un botó per categoria i un xip per tecnologia. No hi ha categories escrites al codi.
3. L'usuari tria la categoria `Aplicació web`, el xip `MySQL` i escriu `llista` al cercador.
4. `projectMatchesFilters()` mira tres condicions per a cada projecte:
   - `byCategory`: la categoria del projecte és `Aplicació web`.
   - `byTechnology`: `state.technologies.every(...)` exigeix que el projecte tingui **totes** les tecnologies seleccionades.
   - `bySearch`: el text del títol, resum, categoria i tecnologies conté `llista` després de `normalizeText()`.
5. `Llista de la compra` compleix les tres condicions i `Free For Wall` no. El comptador diu `Mostrant 1 de 3 projectes`.
6. Si s'afegeix `PHP` a les tecnologies seleccionades, cal que el projecte tingui `MySQL` **i** `PHP`. Per això s'usa `every()` i no `some()`.
7. Si no hi ha cap resultat, la graella s'amaga i apareix el missatge amable.
8. El botó `Netejar filtres` torna els tres valors a l'estat inicial i repinta.

`normalizeText()` fa servir `normalize('NFD')` per separar la lletra de l'accent, una expressió curta per eliminar les marques d'accent, i després `toLowerCase()`. Així una cerca de `formacio` troba `Formació`.

## 5. Glossari de conceptes

- **JSON**: format de text per guardar dades. Fa servir claus (`"name"`), comes i cometes dobles. El navegador el converteix en objectes amb `response.json()`.
- **fetch**: funció del navegador per demanar un fitxer al servidor. Aquí demana els cinc fitxers de `data/`.
- **async/await**: forma de treballar amb operacions que triguen, com `fetch`. `async` marca la funció i `await` espera el resultat.
- **try/catch**: bloc que prova codi que pot fallar. Si `fetch` o `response.json()` fallen, entra al `catch` i retorna `null`.
- **Promise.all**: espera diverses peticions alhora. Cada `loadJson()` ja controla els seus errors, per això una no bloqueja les altres.
- **DOM**: l'arbre d'elements que el navegador crea a partir de l'HTML. JavaScript el pot modificar amb `createElement()`, `appendChild()` i `replaceChildren()`.
- **textContent**: propietat per posar text dins d'un element. No interpreta etiquetes HTML, per això és més segur que `innerHTML`.
- **Esdeveniment**: una acció de l'usuari, com un clic o escriure al cercador. `addEventListener()` associa una funció a aquesta acció.
- **Mètodes de array**: `map()` transforma elements, `filter()` en deixa alguns, `forEach()` repeteix una acció, `every()` exigeix que tots compleixin, `some()` n'exigeix almenys un i `includes()` busca un valor.
- **aria-pressed**: atribut que diu a un lector de pantalla si un botó està premut (`true`) o no (`false`). El CSS també mostra un ✓ visible.
- **aria-live**: atribut que fa que el lector de pantalla anunciï canvis de text, com el comptador de projectes.
- **Template literal**: text entre cometes inverses `` ` ` `` que permet inserir variables amb `${...}`.
- **hidden**: atribut HTML que amaga un element. S'usa per ocultar seccions buides i els seus enllaços.

## 6. Decisions i límits

- **Per què una web estàtica i JSON, i no PHP/MySQL?** Perquè l'enunciat demana un lloc que s'obri al hosting sense instal·lar res ni configurar una base de dades. Les dades s'editen en fitxers de text i el navegador les llegeix. PHP i MySQL es van veure a classe, però aquí no cal backend.
- **Per què no frameworks?** Està prohibit per l'enunciat i, a més, fa el codi més fàcil d'explicar: no hi ha dependències, compilació ni CDNs. La web funciona sense connexió un cop descarregada.
- **Per què un sol fitxer JavaScript?** Facilita seguir l'ordre d'execució i respondre preguntes sense saltar entre mòduls.
- **Per què una secció d'aficions?** És informació personal breu que ajuda a conèixer la persona. Fa servir el mateix patró que les altres seccions i desapareix si la llista està buida.
- **Per què `createElement()` i `textContent`?** Les dades dels JSON es tracten com a text, no com a codi HTML. Això evita interpretar etiquetes posades dins d'un JSON.
- **Què no fa aquest projecte?** No té login, panell d'administració, formulari de contacte, selector d'idioma, mode fosc, analítica ni cookies. No desa dades, no envia correus i no valida res al servidor.
- **Limitació de les dades:** qualsevol persona pot veure el contingut dels JSON mirant el codi de la pàgina. Això és acceptable perquè són dades públiques d'un currículum.

## 7. Mesures d'accessibilitat

- Enllaç `Salta al contingut` per arribar a `main` amb el teclat.
- Estructura semàntica amb `header`, `nav`, `main`, `section` amb el seu encapçalament i `footer`.
- Un sol `h1` i ordre de títols `h1` → `h2` → `h3` → `h4`.
- Focus visible amb `:focus-visible` i contrast dels colors pensat per a WCAG AA.
- Botons i enllaços d'almenys 44 px d'alçada, també en mòbil.
- `aria-pressed` als filtres i símbol ✓ visible perquè l'estat no depengui només del color.
- `aria-live="polite"` al comptador de projectes.
- Text ocult `(s'obre en una pestanya nova)` als enllaços externs, que també porten `rel="noopener noreferrer"`.
- `alt` a les imatges i text accessible per als nivells d'habilitats.
- Imatge de mostra si una captura no existeix o no carrega.
- Avisos clars per a JSON invàlids, JavaScript desactivat i obertura amb `file://`.
- `prefers-reduced-motion` per eliminar transicions si l'usuari ho demana al sistema.

## 8. Preguntes probables i respostes curtes

1. **Com funciona la pàgina en poques paraules?** L'HTML és l'estructura, el CSS el disseny i `main.js` llegeix els JSON i crea el contingut.
2. **Per què fas servir JSON?** Per separar les dades del codi i poder editar-les sense tocar JavaScript.
3. **Què passa si el JSON és invàlid?** Aquella secció mostra un aviso amb el nom del fitxer i la pista sobre comes i cometes; les altres segueixen bé.
4. **Com afegiries un selector d'idioma?** Afegiria un fitxer JSON per idioma i un botó que carregués el corresponent; avui no existeix perquè l'enunciat demana català.
5. **Com faries un panell d'administració?** Caldria backend, login i una base de dades per desar els canvis; aquest projecte és només de lectura.
6. **Per què no obre amb doble clic?** Perquè amb `file://` els navegadors bloquegen `fetch`; cal un servidor local.
7. **Què és `fetch`?** És la funció que demana un fitxer al servidor i retorna una resposta.
8. **Per què `async`/`await`?** Perquè llegir un fitxer triga i cal esperar el resultat abans de pintar.
9. **Què és el DOM?** És l'estructura d'elements del navegador que JavaScript pot crear i modificar.
10. **Per què no fas servir `innerHTML`?** Perquè el text dels JSON podria interpretar-se com a HTML; `textContent` el tracta com a text.
11. **Com es generen els filtres?** Llegeixen les categories i tecnologies dels projectes del JSON; no estan escrites al codi.
12. **Quina diferència hi ha entre `every()` i `some()`?** `every()` exigeix que tots compleixin; `some()` només un. Aquí cal `every()`.
13. **Què fa `normalizeText()`?** Elimina accents i passa a minúscules perquè la cerca sigui còmoda.
14. **Què significa `aria-pressed`?** Indica als lectors de pantalla si un botó de filtre està actiu.
15. **Per què el comptador té `aria-live`?** Perquè l'usuari de lector de pantalla sent el canvi de nombre sense moure's.
16. **Què passa si una imatge no carrega?** Es posa automàticament `img/placeholder.svg`.
17. **Per què els enllaços externs tenen `rel="noopener noreferrer"`?** És una bona pràctica de seguretat en obrir una pestanya nova.
18. **Com canvies el color de tot el lloc?** Edites `--accent` a `:root` de `css/styles.css`.
19. **On poses el CV?** El fitxer a `files/` i la ruta `"cv": "files/cv.pdf"` a `profile.json`.
20. **Com ho publicaries?** Copies la carpeta sencera al hosting i mantens les rutes relatives i les majúscules exactes.
21. **Per què tens aficions al portfolio?** Són dades personals opcionals; si la llista està buida, la secció i el seu enllaç s'amaguen.

## 9. Millores futures

- Comprovar la forma dels JSON amb validació abans de pintar, per detectar camps obligatoris que faltin.
- Permetre cercar diverses paraules separades per espais.
- Afegir ordenació dels projectes per any o per títol.
- Afegir una eina molt senzilla per editar els JSON després de classe, sempre fora de la web pública.
- Millorar les imatges amb versions petites per a mòbil i textos alternatius més detallats.
- Fer proves amb lectors de pantalla reals i amb més mides de pantalla.
