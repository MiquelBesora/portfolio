# Portfolio personal

Web estàtica d'una sola pàgina per mostrar un currículum, els projectes, les habilitats, les aficions, la formació i els certificats. Està feta només amb HTML5, CSS3 i JavaScript pur. No hi ha base de dades ni backend: el contingut està en fitxers JSON dins de `data/` i el navegador el llegeix amb `fetch`.

Les dades s'editen als fitxers JSON de `data/`.

## Estructura

```text
Portfolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── data/
│   ├── profile.json
│   ├── skills.json
│   ├── hobbies.json
│   ├── projects.json
│   └── education.json
├── img/
│   ├── placeholder.svg
│   └── projects/
│       ├── LlistApp.png
│       └── FreeForWall.png
├── files/
├── README.md
└── DEFENSA.md
```

- `img/placeholder.svg`: imatge de mostra quan una foto o captura falta o no carrega.
- `img/projects/`: carpeta per a les captures dels projectes.
- `files/`: carpeta opcional per al PDF del currículum.

## Com executar-ho en local

### Opció 1: Live Server de VS Code

1. Obre la carpeta `Portfolio` a VS Code.
2. Fes clic dret sobre `index.html`.
3. Tria **Open with Live Server**.
4. S'obrirà una adreça local com `http://localhost:5500`.

### Opció 2: servidor de Python

Des de la carpeta `Portfolio`, escriu:

```bash
python -m http.server 8000
```

A Windows, si `python` no funciona, prova:

```bash
py -m http.server 8000
```

Després obre `http://localhost:8000` al navegador. Per aturar el servidor, prem `Ctrl + C` a la terminal.

### Per què no serveix fer doble clic a `index.html`

En fer doble clic, el navegador obre la pàgina amb `file://`. Per seguretat, molts navegadors bloquegen `fetch` en aquest mode i no poden llegir els JSON. Per això la pàgina mostra un aviso explicatiu. Amb Live Server o amb Python, l'adreça comença per `http://` i `fetch` funciona.

No cal instal·lar res del projecte: no hi ha `npm`, compilació ni dependències externes.

## Com afegir un projecte

1. Obre `data/projects.json`.
2. Afegeix un objecte dins de la llista `[ ... ]`. Si ja hi ha projectes, posa una coma després de l'objecte anterior.
3. Omple els camps obligatoris: `title`, `category`, `summary` i `technologies`.
4. Desa el fitxer i actualitza la pàgina al navegador.

Plantilla per copiar:

```json
{
  "title": "Nom del projecte",
  "category": "Aplicació web",
  "summary": "Una o dues frases per a la targeta.",
  "technologies": ["PHP", "MySQL"],
  "year": 2025,
  "description": "Text llarg opcional, es veu en desplegar la targeta.",
  "image": "img/projects/captura.png",
  "imageAlt": "Descripció de la imatge",
  "team": ["Nom de la parella"],
  "role": "Què he fet jo en aquest projecte.",
  "links": [
    { "label": "Veure projecte", "url": "https://example.com/projecte" },
    { "label": "Codi", "url": "https://example.com/codi" }
  ]
}
```

Els camps `year`, `description`, `image`, `imageAlt`, `team`, `role` i `links` són opcionals. Si els omets, no apareix cap espai buit ni cap text `undefined`. La imatge sempre es mostra: si no poses `image` o el fitxer no carrega, es fa servir `img/placeholder.svg`.

## Com afegir una habilitat

1. Obre `data/skills.json`.
2. Afegeix un objecte amb `category` i `items`.
3. Dins de `items`, posa objectes amb `name` i, si vols, `level` del 1 al 5.
4. Desa i actualitza.

Plantilla per copiar:

```json
{
  "category": "Frontend",
  "items": [
    { "name": "HTML", "level": 4 },
    { "name": "CSS", "level": 3 },
    { "name": "JavaScript", "level": 3 }
  ]
}
```

El nivell 1 es pot entendre com a bàsic i el 5 com a avançat. Per exemple, `Laravel` té nivell 1 perquè els coneixements són bàsics. Els punts són decoratius; per a lectors de pantalla es llegeix un text com `Nivell 4 de 5`.

## Com afegir una afició

1. Obre `data/hobbies.json`.
2. Afegeix un objecte amb `name`. La descripció és opcional.
3. Desa i actualitza.

Plantilla per copiar:

```json
{
  "name": "Lectura",
  "description": "Text opcional sobre aquesta afició."
}
```

Si vols treure la secció, deixa la llista buida (`[]`): la secció i el seu enllaç del menú s'oculten automàticament.

## Com afegir formació i certificats

1. Obre `data/education.json`.
2. Afegeix l'entrada a `education` o a `certificates`, segons correspongui.
3. En formació, `title` és obligatori. En certificats, també.
4. Desa i actualitza.

Plantilla de formació:

```json
{
  "title": "Nom de la formació",
  "institution": "Centre",
  "period": "2024 - Actualitat",
  "description": "Text opcional."
}
```

Plantilla de certificat:

```json
{
  "title": "Nom del certificat",
  "issuer": "Entitat",
  "date": "2025",
  "url": "https://example.com/certificat"
}
```

Si una de les dues llistes està buida, no es pinta. Si totes dues estan buides, s'amaga la secció sencera i el seu enllaç del menú.

## Categories i tecnologies exactes

Els filtres es creen a partir dels valors que hi ha a `data/projects.json`. Per això cal escriure sempre igual una categoria o una tecnologia:

- `PHP` i `php` es consideren valors diferents.
- `Aplicació web` i `Aplicacio web` també.
- Si escrius una categoria nova al JSON, apareixerà un botó nou automàticament.
- No cal tocar `js/main.js` per afegir categories ni tecnologies.

L'ordre dels elements és l'ordre del JSON. El botó `Tots` sempre és el primer de les categories.

## Com afegir imatges

1. Copia la captura dins de `img/projects/`.
2. Fes servir un nom clar i estable, sense espais ni accents; si el fitxer ja existeix, mantén les majúscules exactes (per exemple `LlistApp.png`).
3. Afegeix al projecte les claus `image` i `imageAlt`:

```json
"image": "img/projects/captura-projecte.png",
"imageAlt": "Captura de la llista de la compra al mòbil"
```

Les rutes són relatives: no comencen amb `/`. En un servidor Linux, les majúscules importen, així que el nom del fitxer i la ruta del JSON han de coincidir exactament. No s'han de fer servir imatges de CDNs: la web ha de funcionar sense connexió.

Per afegir la foto personal, posa `"photo": "img/foto.jpg"` a `data/profile.json`. Per afegir el PDF del currículum, posa `"cv": "files/cv.pdf"` i copia el fitxer a `files/`.

## Errors típics de JSON

- Coma final: `["PHP", "MySQL",]` no és vàlid. La coma va entre elements, no després del darrer.
- Cometes: JSON fa servir cometes dobles `"així"`, no cometes simples `'així'`.
- Falta una coma entre objectes d'una llista.
- Falta un corchete `[` o `]` o una clau `{` o `}`.
- Posar una paraula sense cometes.
- Escriure la ruta d'una imatge amb majúscules diferents o amb accents al nom.

Si un JSON és invàlid, la secció afectada mostra un aviso amb el nom del fitxer i la pista `Revisa que el JSON sigui vàlid (comes, cometes...)`. Les altres seccions segueixen funcionant perquè cada fitxer es carrega per separat.

## Canviar el color

Tots els colors estan a `:root` dins de `css/styles.css`. Per canviar la paleta, edita `--accent`. Els altres colors (`--text`, `--muted`, `--background`, `--surface`, `--border` i `--focus`) també són variables.

## Publicar-ho

1. Copia la carpeta `Portfolio` sencera al hosting.
2. Mantén la mateixa estructura de carpetes i les majúscules exactes.
3. No cal compilar ni generar cap fitxer extra.
4. Comprova que `index.html` estigui a l'arrel de la carpeta publicada.
5. Oberta la web, prova els filtres, els enllaços i les imatges.

Com que totes les rutes són relatives, també funcionaria dins d'una subcarpeta, per exemple `portfolio/` dins del teu domini.
