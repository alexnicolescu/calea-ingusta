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
- Look for a question with the same answer and source before adding one.
- Say „ilustrare”, not „pildă” or „parabolă”.

`npm test` and `npm run build` fail while a question is new or changed and not confirmed.
