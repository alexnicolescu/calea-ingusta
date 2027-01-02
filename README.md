# Calea îngustă

Joc biblic de masă, pentru 2–12 jucători aflați în aceeași cameră, fiecare cu telefonul lui.
Un ecran comun (televizor, tabletă) este opțional.

Angular + Firebase Realtime Database. Regulile sunt scrise în TypeScript simplu, fără Angular.

## Pornire

Ai nevoie de [Node.js](https://nodejs.org) 22.22 sau mai nou.

```bash
npm install
npm start        # http://localhost:4200
npm test
npm run build
```

Dacă golești `databaseURL` din `src/environments/environment.ts`, jocul merge **în modul de
probă**, fără Firebase: leagă filele aceluiași browser. Deschide
mai multe file și fiecare este un jucător. Poți juca și singur, cu boți: îi adaugi din camera de așteptare.

## Jocul pe mai multe telefoane (Firebase)

1. Creează un proiect în [consola Firebase](https://console.firebase.google.com).
2. **Authentication → Sign-in method**: activează **Anonymous**.
3. **Realtime Database**: creează baza de date, în modul blocat (_locked mode_).
4. **Project settings → Your apps**: adaugă o aplicație web și copiază configurația ei în
   `src/environments/environment.ts`. Aceste valori sunt publice; accesul îl apără regulile din
   `database.rules.json`. Nu pune niciodată în repo o cheie de tip _service account_.
5. Publică regulile și jocul:

```bash
npx firebase-tools login
npm run build
npx firebase-tools deploy --only database,hosting
```

Camerele vechi nu se șterg singure din baza de date; le poți șterge din consolă.

## Cum este împărțit codul

Fiecare strat le cunoaște numai pe cele de deasupra lui.

| Dosar                | Ce conține                                                                     |
| -------------------- | ------------------------------------------------------------------------------ |
| `app/domain`         | Regulile: `model` (tipuri), `content` (întrebări, evenimente), `engine`        |
| `app/infrastructure` | Legătura dintre telefoane: `RealtimeStore`, cu variantele Firebase și locală   |
| `app/application`    | Ce leagă regulile de ecrane: camera, gazda, profilul, sunetele                 |
| `app/ui`             | Ecranele: `pages`, `room` (masa de joc), `shared` (pionul, zarul, cronometrul) |

Telefonul gazdei rulează regulile (`GameEngine`) și trimite fiecărui telefon numai ce are voie
să vadă (`projector.ts`). Punctele și cărțile celorlalți nu ajung la tine.

## Unde schimbi ceva

| Vreau să…                              | Fișier (în `src/app/domain`)                              |
| -------------------------------------- | --------------------------------------------------------- |
| adaug sau corectez o întrebare         | `content/questions/*.json`                                |
| adaug sau corectez un text al zilei    | `content/daily-texts.ts`                                  |
| schimb punctele, timpii sau pragurile  | `model/game-values.ts`                                    |
| schimb cât de grele sunt întrebările   | `content/difficulties.ts`                                 |
| schimb cum joacă boții                 | `engine/bot-player.ts`                                    |
| adaug un eveniment al turei            | `content/round-events.ts`                                 |
| adaug un eveniment de viață            | `content/life-events.ts`                                  |
| adaug o situație de încercare          | `content/trial-situations.ts`                             |
| schimb câte pătrățele sunt din fiecare | `content/squares.ts`                                      |
| schimb durata partidelor               | `content/game-lengths.ts`                                 |
| adaug un fel nou de pas într-o mutare  | un fișier în `engine/steps`, trecut în `step-registry.ts` |

## Cât de sigure sunt întrebările

Versetele sunt numai din Traducerea lumii noi, ediția de studiu. Celelalte informații sunt de pe
jw.org și wol.jw.org, în română; din engleză numai unde nu există pagina în română, iar eticheta
sursei se termină cu „, în engleză”.

Registrul `content/questions/verification/ledger.json` ține minte starea fiecărei întrebări și a fiecărui text al zilei:

| Stare     | Ce înseamnă                                                            |
| --------- | ---------------------------------------------------------------------- |
| `read`    | fiecare informație a fost citită în sursă, pentru întrebarea aceasta   |
| `audited` | a trecut prin verificarea tuturor întrebărilor și nu s-a schimbat apoi |
| `waiting` | a fost scrisă după sursă, dar nu a fost citită a doua oară lângă sursă |

```bash
npm run questions                        # câte sunt verificate
npm run questions -- next 20 history     # ce urmează de verificat
npm run questions -- old 50              # cele verificate cel mai demult, bune de recitit
npm run questions -- gaps                # unde sunt puține întrebări
npm run questions -- gaps Isaia          # ce capitole din Isaia nu au nicio întrebare
npm run questions -- similar "textul"    # ce s-a întrebat deja despre același lucru
npm run questions -- similar             # întrebările care seamănă cel mai mult între ele
npm run questions -- confirm <id>...     # am citit-o în sursă
npm run questions -- doubt <id>...       # a fost semnalată: se verifică din nou
```

Registrul păstrează și amprenta textului. Dacă o întrebare este nouă sau se schimbă după ce a fost
verificată, `npm test` și `npm run build` nu trec până când nu este citită din nou în sursă și confirmată. Ce este
deja `read` și nu s-a schimbat nu se mai verifică. `confirm` se scrie numai după citirea sursei.

## Testele

GitHub le rulează singur la fiecare modificare trimisă; le vezi în fila **Actions**. Regulile bazei de date
au testele lor (`rules`), pornite cu `npm run test:rules`. Acestea cer Java 21 sau mai nou, așa că local
nu sunt obligatorii.

Testele verifică fișierele cu întrebări și evenimente, regulile, telefonul gazdei și setările camerei. Joacă și partide întregi, cu 2–12 jucători și cu toate întrebările, așa că
`npm test` prinde repede o schimbare care strică jocul.
