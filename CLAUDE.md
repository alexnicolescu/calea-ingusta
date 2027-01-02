# Calea îngustă

Read `README.md` for how the code is organised. Code and commits are in English, what players see
is in Romanian. She publishes the game herself.

## Questions

Before adding or changing questions, run `npm run questions` and tell her how many are checked, how
many are waiting and how many are new or changed. Tell her again at the end.

- Bible verses come only from the New World Translation, study edition (`nwtsty` on wol.jw.org).
- Everything else comes from jw.org or wol.jw.org, in Romanian. Use an English page only when the
  article does not exist in Romanian, never for doctrine, and end its label with „, în engleză”.
- Read the source while writing the question. Every fact must be in it: the prompt, the answer, the
  clues and the explanation (`learn`), where small additions slip in most easily.
- Then, for each question that was really read: `npm run questions -- confirm <id>...`. Never confirm
  from memory, nor to make a test or a build pass.
- A tool that summarises a page may answer „not stated” about something that is there, in a footnote or
  a caption. Open the page itself before changing or dropping a question because of it.
- What could not be read stays unconfirmed: say so, or leave the question out. `doubt <id>` sends
  one that players reported back to the waiting ones.
- Do not check again what is `read` and unchanged. `next 20 history` gives what comes next, grouped
  by source page.
- Choose what to add with `npm run questions -- gaps` (and `gaps <book>`): prefer what is missing.
- Before adding one, run `npm run questions -- similar "prompt and answer"`; leave out what was asked
  already, also as true/false or on a map.
- Write the wrong choices as long and as believable as the right one, and surely wrong: a test fails when
  the right one stands out by its length.
- The daily texts (`content/daily-texts.ts`) follow all these rules. Their ids have spaces: quote them.
- `old 50` gives those read the longest ago, for when she wants them read again.
- Say „ilustrare”, not „pildă” or „parabolă”.

`npm test` and `npm run build` fail while a question is new or changed and not confirmed.

## Before pushing

Run `npm test -- --watch=false` and `npm run build`, then push and look at the run on GitHub Actions. The tests
of `database.rules.json` (`npm run test:rules`) need an emulator; where it cannot be downloaded, only
GitHub runs them. Change the rules and their tests together.
