# Portfolio — Roblox Game Developer & UGC Creator

Statyczna strona portfolio: Vite + React + TypeScript + Tailwind + Framer Motion.
Bez backendu. Cala tresc siedzi w **jednym pliku** — `src/data/content.ts`.

---

## Spis tresci

1. [Szybki start](#1-szybki-start)
2. [Co wypelnic na starcie (TODO)](#2-co-wypelnic-na-starcie-todo)
3. [Jak dodac nowa gre — krok po kroku](#3-jak-dodac-nowa-gre--krok-po-kroku)
4. [Jak dodac item UGC — krok po kroku](#4-jak-dodac-item-ugc--krok-po-kroku)
5. [Gdzie wrzucac filmiki i zdjecia](#5-gdzie-wrzucac-filmiki-i-zdjecia)
6. [Jak podmienic ikony](#6-jak-podmienic-ikony)
7. [Deploy na GitHub Pages](#7-deploy-na-github-pages)
8. [Git LFS dla wideo](#8-git-lfs-dla-wideo)
9. [Kolory, fonty, styl](#9-kolory-fonty-styl)
10. [Skrypty pomocnicze](#10-skrypty-pomocnicze)

---

## 1. Szybki start

Potrzebujesz **Node.js 20+**.

```bash
npm install      # instalacja zaleznosci (raz)
npm run dev      # serwer developerski -> http://localhost:5173
npm run build    # produkcyjny build do dist/
npm run preview  # podglad zbudowanej wersji
```

Podczas `npm run dev` zmiany w plikach widac od razu, bez restartu.

---

## 2. Co wypelnic na starcie (TODO)

W kodzie zostawilem znaczniki `TODO_` i komentarze `// TODO:`. Znajdziesz je tak:

```bash
grep -rn "TODO" src/ index.html
```

> **Jezyk:** wszystkie teksty widoczne na stronie sa po **angielsku**.
> Komentarze w kodzie i ten README zostaja po polsku - sa dla Ciebie, nie dla
> odwiedzajacych. Jesli dopisujesz tresc, pisz ja po angielsku.

**Juz uzupelnione:**

| Gdzie | Wartosc |
|---|---|
| `profile.name` | `Lopim Official` (naglowek, navbar, stopka) |
| `contact[]` → Roblox | `LopimDev` |
| `contact[]` → Discord | `Enzu5g` |
| `contact[]` → X / Twitter | `@Lopim_Official` |
| `contact[]` → UGC Store | grupa `Lopim UGC` (667436398) |
| `games[]` | 5 gier — tytuly, linki, visits i miniatury prosto z API Roblox |
| `ugc[]` | 19 itemow — nazwy, ceny, linki i rendery prosto z katalogu |

**Co warto jeszcze poprawic** (nic z tego nie jest widoczne jako "TODO" na stronie):

| Gdzie | Co zmienic |
|---|---|
| `src/data/content.ts` → `games[].role` | wszedzie wpisalem `Developer` — wstaw swoja realna role |
| `src/data/content.ts` → `games[].tags` | tagi sa zgadniete z tytulow, popraw gatunki |
| `src/data/content.ts` → `games[].description` | pole opcjonalne, dopisz opis a pokaze sie w lightboxie |
| `public/media/showreel/` | showreel to nadal placeholder z `make-media.mjs` |

> **Sekcja "My Overall Statistics" to liczby z calej kariery**, a nie suma gier
> z sekcji "Games". W portfolio pokazujesz tylko wybrane tytuly, wiec te dwie
> rzeczy celowo sie nie sumuja — dlatego naglowek mowi "overall", a lead pod nim
> dopowiada "not just the projects listed below". `scripts/fetch-roblox.mjs`
> **nie** rusza tych liczb; zmieniasz je recznie w `stats[]`.

> **Gry sa wydane pod cudzymi grupami** (Cursor Works, Meme Machine Studios,
> Front Page Games Only, Baby Penguin games) — karta pokazuje to jako
> `Developer · <studio>`. Jesli to mylace, usun pole `studio` z `content.ts`.

> **Discord** nie ma publicznego adresu po samym nicku, dlatego ten wpis nie ma
> pola `href` - pokazuje sie przy nim tylko przycisk kopiowania. Jesli chcesz
> linkowac do serwera, dopisz `href` z zaproszeniem.

Po zmianie nicku wygeneruj nowy obrazek do social mediow:

```bash
node scripts/make-og.mjs     # nadpisuje public/og.png
```

---

## 3. Jak dodac nowa gre — krok po kroku

> **Najszybciej:** dopisz `{ placeId: <id z linku>, slug: 'nazwa-gry' }` do tablicy
> `GAMES` w `scripts/fetch-roblox.mjs` i odpal `node scripts/fetch-roblox.mjs`.
> Miniatury, tytul i liczba odwiedzin sciagna sie same. Ponizej wersja reczna.

**Krok 1.** Wymysl `slug` — krotka nazwa bez spacji i polskich znakow, np. `tap-breakers`.

**Krok 2.** Zrob folder i wrzuc media:

```
public/media/games/tap-breakers/
    cover.jpg          <- miniatura karty (zalecane 1280x720, JPG)
    preview.mp4        <- krotki gameplay, gra na hover (5-10 s, bez dzwieku)
    gallery/
        1.jpg
        2.jpg
        3.jpg          <- dowolna liczba screenow
```

**Krok 3.** Dopisz wpis w `src/data/content.ts` w tablicy `games`:

```ts
{
  slug: 'tap-breakers',
  title: 'Tap Breakers',
  role: 'Scripter',
  studio: 'Cursor Works',          // opcjonalne - grupa wydajaca
  visits: '88K',
  tags: ['Simulator', 'Clicker', 'Progression'],
  link: 'https://www.roblox.com/games/78300346546581',
  cover: '/media/games/tap-breakers/cover.jpg',
  video: '/media/games/tap-breakers/preview.mp4',
  gallery: [
    '/media/games/tap-breakers/gallery/1.jpg',
    '/media/games/tap-breakers/gallery/2.jpg',
  ],
  description: 'Co robiles, jaki byl efekt.',
},
```

**Krok 4.** Zapisz plik — strona przeladuje sie sama.

> **Uwaga o sciezkach:** zawsze zaczynaj od `/media/...` (bez `public`).
> Nie dopisuj nazwy repo — robi to za Ciebie helper `asset()` z `src/lib/asset.ts`.

**Pola opcjonalne:** `video`, `studio`, `gallery`, `description`. Jesli pominiesz `video`,
karta po prostu nie odtworzy nic na hover. Jesli pominiesz `gallery`,
lightbox pokaze samo `cover`.

---

## 4. Jak dodac item UGC — krok po kroku

**Krok 1.** Folder z mediami:

```
public/media/ugc/burger-hat/
    cover.png          <- kwadrat, zalecane 800x800 (PNG, moze byc przezroczysty)
    gallery/
        1.png          <- opcjonalnie
```

**Krok 2.** Wpis w `src/data/content.ts` w tablicy `ugc`:

```ts
{
  slug: 'burger-hat',
  title: 'Burger Hat',
  type: 'Hat',
  price: 95,                       // opcjonalne - pokazuje sie w lightboxie
  link: 'https://www.roblox.com/catalog/114503517452972',
  cover: '/media/ugc/burger-hat/cover.png',
},
```

Siatka UGC sama sie ulozy — 2 kolumny na telefonie, 4 na desktopie.
Pod siatka jest przycisk linkujacy do calego sklepu — adres siedzi
w `export const ugcStore` w tym samym pliku.

---

## 5. Gdzie wrzucac filmiki i zdjecia

```
public/
  media/
    games/<slug>/cover.jpg          miniatura karty gry
    games/<slug>/preview.mp4        gameplay na hover
    games/<slug>/gallery/*.jpg      screeny do lightboxa
    ugc/<slug>/cover.png            miniatura itemu
    ugc/<slug>/gallery/*.png        dodatkowe rendery
    showreel/showreel.mp4           duze wideo w tle hero
    showreel/poster.jpg             klatka pokazywana, zanim wideo wstanie
  icons/                            ikony z Gvesster Icon Pack
```

**Zalecenia techniczne:**

- **Wideo:** MP4 / H.264, bez sciezki audio (i tak leci wyciszone), 5–10 s, do ~5 MB.
  Kompresja:
  `ffmpeg -i input.mp4 -c:v libx264 -crf 28 -an -vf scale=960:-2 preview.mp4`
- **Obrazy:** JPG dla screenow, PNG dla itemow z przezroczystoscia.
  Okladki gier 1280x720, itemy UGC 800x800.
- Wszystkie obrazy maja `loading="lazy"`, a wideo `preload="metadata"` i odtwarzaja
  sie dopiero na hover — nie musisz sie martwic o wydajnosc przy kilkunastu pozycjach.

**Wylaczenie wideo w hero:** w `content.ts` ustaw `showreel.src = null`.

---

## 6. Jak podmienic ikony

W `public/icons/` leza ikony wybrane z **Gvesster Icon Pack v6**
(wariant *Outline*, 256 px):

| Plik | Zrodlo w packu | Gdzie sie pojawia |
|---|---|---|
| `stats.png` | `Main/Stats` | statystyka *Visits* |
| `friends.png` | `Character/Friends` | statystyka *Group Members* |
| `shirt.png` | `Clothing/Purple Shirt` | statystyka *UGC Creator* |
| `controller.png` | `Tech/Controller` | naglowek sekcji *Gry* |
| `paintbrush.png` | `Tools/Paintbrush Purple` | naglowek sekcji *UGC* |
| `message-box.png` | `UI/Message Box` | kontakt: e-mail |
| `robux.png` | `Currency/Golden Robux` | kontakt: Roblox |
| `discord.png` | `Tech/Discord (Gamepad Badge)` | kontakt: Discord |
| `x.png` | `Tech/X (Twitter)` | kontakt: X |
| `rocket.png` | `Tech/Rocket` | przycisk *Zobacz projekty* |

**Zeby podmienic ikone:** wrzuc nowy PNG pod ta sama nazwa do `public/icons/`.
Nic wiecej nie trzeba.

**Zeby dodac inna ikone z packa:** skopiuj plik `<Nazwa> Outline 256px.png`,
nazwij po swojemu (male litery, myslniki) i podaj sciezke `/icons/twoja-ikona.png`
w `content.ts` (pole `icon`) lub w `SectionHeading`.

Ikony renderuja sie w komponencie `IconChip` — szklany kwadrat 10 px z wewnetrzna
poswiata. Kolor ikon zostaje nietkniety, to jedyne miejsce z pelna paleta.

> **Licencja:** Gvesster Icon Pack pozwala na uzycie w projektach wlasnych
> i komercyjnych, ale **nie** w pracach na zlecenie klienta i nie do odsprzedazy.
> Kredyt dla [@gvesster](https://www.gvesster.com/linkhub/gvesster) — opcjonalny,
> ale mile widziany.

---

## 7. Deploy na GitHub Pages

**Krok 1.** Zaloz repo na GitHubie i wypchnij kod:

```bash
git init
git branch -M main
git add .
git commit -m "Portfolio"
git remote add origin https://github.com/Lopim121212/LopimDev.git
git push -u origin main
```

**Krok 2.** W repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

**Krok 3.** Gotowe. Kazdy `push` na `main` uruchamia `.github/workflows/deploy.yml`,
ktory buduje strone i publikuje ja pod:

```
https://lopim121212.github.io/LopimDev/
```

### A co z `base`?

`vite.config.ts` czyta `base` ze zmiennej `VITE_BASE`. Workflow ustawia ja
automatycznie na `/NAZWA-REPO/` — albo na `/`, jesli repo nazywa sie
`UZYTKOWNIK.github.io`. **Nic nie musisz zmieniac recznie.**

Jesli podepniesz **wlasna domene**, dodaj plik `public/CNAME` z domena w srodku
i ustaw w workflow `VITE_BASE: /`.

Lokalnie (`npm run dev`) `base` to zawsze `/`.

---

## 8. Git LFS dla wideo

Pliki `.mp4` sa ciezkie i zapychaja historie gita, dlatego `.gitattributes`
kieruje je do **Git LFS**. Zanim dodasz pierwsze wideo, odpal **raz**:

```bash
git lfs install
```

Jesli nie masz Git LFS: <https://git-lfs.com>. Sprawdzenie, czy dziala:

```bash
git lfs track          # powinno wypisac *.mp4, *.mov, *.webm
git lfs ls-files       # lista plikow trzymanych w LFS
```

Workflow deployu robi `checkout` z `lfs: true`, wiec na produkcji laduja
prawdziwe filmy, a nie wskazniki LFS.

> **Limity:** darmowy plan GitHuba daje 1 GB miejsca i 1 GB transferu LFS
> miesiecznie. Przy kilkunastu krotkich preview'ach spokojnie sie miescisz,
> ale nie wrzucaj tam surowych nagran 4K.

---

## 9. Kolory, fonty, styl

**Paleta** (`src/index.css` → `:root` oraz `tailwind.config.js`):

```
--bg-void          #08080A   tlo glowne
--bg-deep          #0E0E12   sekcje
--surface          #16161C   karty
--surface-2        #1E1E26   hover kart
--line             #2A2A34   obramowania
--text             #F2F2F5   tekst
--text-dim         #8A8A96   tekst drugorzedny
--glow             #FFFFFF   biala poswiata
--accent-violet    #8B3FA8   fiolet
--accent-violet-hi #B45CD9
--accent-orange    #E8622C   pomarancz
```

Zasada: **90% strony to czern i biel.** Fiolet i pomarancz pojawiaja sie tylko
w aktywnej nawigacji, gradiencie liczb, hoverze CTA i poswiacie pod karta gry.

**Fonty:** Clash Display (naglowki) + Satoshi (tresc) z Fontshare, wpiete
w `index.html` jako `<link rel="preload" as="style" onload="this.rel='stylesheet'">`
z `display=swap`. Celowo **nie** przez `@import` w CSS — tamten wariant tworzy
lancuch zapytan (HTML -> CSS -> CSS fontow) i kosztuje ~450 ms do pierwszego
malowania. Jesli zmieniasz fonty, edytuj `index.html` **oraz** `fontFamily`
w `tailwind.config.js`.

**Klasy pomocnicze** (`src/index.css`):

| Klasa | Do czego |
|---|---|
| `.glass` / `.glass-hover` | szklane karty |
| `.icon-chip` | kwadrat pod ikone z packa |
| `.glow-text` / `.glow-soft` | biala poswiata |
| `.pattern-halftone` | siatka kropek (glowny pattern) |
| `.pattern-stripes` | ukosne paski (separator) |
| `.num-gradient` | gradient na liczbach statystyk |
| `.pill` | tagi i umiejetnosci |
| `.btn` + `.btn-primary` / `.btn-ghost` | przyciski |
| `.shell` | kontener o max szerokosci |

**Siatka kropek (efekt rybiego oka)** — `src/components/Halftone.tsx`.
Kropki pod kursorem rosna, rozjezdzaja sie na zewnatrz i lekko lapia fiolet
z palety. Nie da sie tego zrobic samym CSS-em (`.pattern-halftone` to jeden
powtarzany `radial-gradient` — nie ma jak skalowac pojedynczej kropki), wiec
rysuje je canvas wstawiony **wewnatrz** warstwy wzoru: dziedziczy jej maske
i `opacity`, wiec kolejnosc warstw zostaje bez zmian.

Pokretla na gorze pliku:

| Stala | Znaczenie |
|---|---|
| `LENS_R` | zasieg soczewki w px (domyslnie 190) |
| `GROW` | ile razy kropka rosnie w centrum |
| `PUSH_RATIO` | wypchniecie na zewnatrz jako ulamek rozstawu siatki |
| `A_BOOST` | dodatkowa jasnosc w centrum |

Wszystkie instancje dziela **jeden** `requestAnimationFrame` i jeden listener
kursora, a canvas przerysowuje sie tylko wtedy, gdy soczewka jest w jego
poblizu. Na urzadzeniach dotykowych i przy `prefers-reduced-motion` canvas
w ogole sie nie renderuje — zostaje statyczny wzor z CSS.

**Animacje** respektuja `prefers-reduced-motion` — globalnie w CSS oraz przez
`<MotionConfig reducedMotion="user">` w `src/App.tsx`.

---

## 10. Skrypty pomocnicze

Sa w `scripts/` i sluza wylacznie do developmentu.

```bash
# prawdziwe dane z API Roblox: gry, itemy UGC, visits + miniatury
node scripts/fetch-roblox.mjs

# placeholderowe media (nadpisuje public/media!) - wymaga ffmpeg
bash scripts/make-placeholders.sh

# obrazek Open Graph -> public/og.png
node scripts/make-og.mjs

# zrzuty ekranu do .shots/ (wymaga: npm i puppeteer-core --no-save)
node scripts/shot.mjs                # 360, 768, 1440, 1920 - cala strona
node scripts/shot.mjs 1440 games     # konkretna szerokosc + sekcja

# test dymny: lightbox, klawiatura, bledy konsoli, brakujace media
node scripts/check.mjs

# audyt Lighthouse na zbudowanej wersji (wymaga: npm i lighthouse --no-save)
MSYS_NO_PATHCONV=1 VITE_BASE=/roblox-portfolio/ npx vite build
MSYS_NO_PATHCONV=1 VITE_BASE=/roblox-portfolio/ npx vite preview --port 4173
node scripts/lh.mjs                  # -> wyniki + lista audytow ponizej 90
```

### `fetch-roblox.mjs` — skad biora sie dane

Skrypt gada z publicznymi API Roblox (bez klucza, bez logowania):

| API | Po co |
|---|---|
| `apis.roblox.com/universes/v1/places/{id}/universe` | `placeId` z linku → `universeId` |
| `games.roblox.com/v1/games` | tytul, liczba odwiedzin, polubienia, grupa wydajaca |
| `thumbnails.roblox.com/v1/games/multiget/thumbnails` | miniatury gier (do 5 na gre) |
| `catalog.roblox.com/v1/search/items` | lista itemow w sklepie grupy |
| `economy.roblox.com/v2/assets/{id}/details` | nazwa, cena, typ itemu |
| `groups.roblox.com/v1/groups/{id}` | nazwa grupy, liczba czlonkow, ID wlasciciela |

Zapisuje wszystko do `.cache/roblox.json` i sciaga obrazki do `public/media/`.
Miniatury gier pobiera jako **JPEG** (w PNG te same rendery waza ~6x wiecej —
6,5 MB vs 1,4 MB), a itemy UGC jako **PNG**, bo maja przezroczyste tlo.

Zeby dodac nowa gre, dopisz `{ placeId, slug }` do tablicy `GAMES` na gorze
skryptu i odpal go ponownie. Itemy UGC zaciagaja sie same z grupy.

**Skrypt nie nadpisuje `content.ts`** — po odpaleniu przepisz nowe liczby recznie.
Dzieki temu Twoje opisy, role i tagi nie znikaja przy odswiezaniu danych.

> Ostatni pomiar: **Performance 92, Accessibility 100, Best Practices 100, SEO 100.**
> Wbudowany launcher Lighthouse nie startuje poprawnie na Windowsie (blad `NO_FCP`),
> dlatego `scripts/lh.mjs` podpina go do Chrome'a sterowanego przez puppeteer-core.

> `scripts/shot.mjs`, `scripts/check.mjs` i `scripts/make-og.mjs` wymagaja
> `npm i puppeteer-core --no-save` oraz Chrome'a w domyslnej sciezce
> (zmienisz ja na gorze pliku). `shot.mjs` i `check.mjs` potrzebuja
> tez uruchomionego `npm run dev`.

---

## Struktura projektu

```
src/
  data/content.ts        <- TU EDYTUJESZ TRESC
  lib/
    asset.ts             sklejanie sciezek z `base`
    hooks.ts             count-up, magnetic, active section, copy, lock scroll
  components/
    Navbar, Footer, Section, Sparkle, NoiseOverlay, CursorGlow,
    IconChip, MagneticButton, TiltCard, Lightbox
  sections/
    Hero, Stats, Games, Ugc, About, Contact
public/
  icons/                 ikony z packa
  media/                 Twoje filmy i zdjecia
  favicon.svg, og.png
```
