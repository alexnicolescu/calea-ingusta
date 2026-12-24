import { GenderedText } from '../model/pawn';
import { TrialLevel } from '../model/step';

/**
 * Everyday situations. They never name a sin, and never assume that the player
 * is married or has children.
 */
export const TRIAL_SITUATIONS: Record<TrialLevel, GenderedText[]> = {
  minor: [
    {
      brother: 'Ai ținut o cuvântare și mulți ți-au spus că a fost foarte bună.',
      sister: 'Ai avut o temă la întrunire și multe surori ți-au spus că a fost foarte bună.',
    },
    {
      brother: 'Un frate mai tânăr a fost numit slujitor auxiliar înaintea ta.',
      sister: 'O prietenă a fost invitată la Școala pentru pionieri, iar tu nu.',
    },
    {
      brother: 'Ai întârziat la serviciu, iar șeful te întreabă de ce.',
      sister: 'Ai întârziat la serviciu, iar șefa te întreabă de ce.',
    },
    'Cineva din congregație ți-a vorbit tăios, iar tu te tot gândești la asta.',
    {
      brother:
        'Un frate îți povestește ceva neplăcut despre altcineva și te întreabă ce părere ai.',
      sister: 'O soră îți povestește ceva neplăcut despre altcineva și te întreabă ce părere ai.',
    },
    {
      brother: 'Este seara întrunirii, afară plouă și ești foarte obosit după serviciu.',
      sister: 'Este seara întrunirii, afară plouă și ești foarte obosită după serviciu.',
    },
    'Un vecin a parcat iar pe locul tău, iar tu te grăbești.',
    'Casierița ți-a dat rest mai mult decât trebuia.',
    'Un prieten îți arată telefonul nou și scump pe care și l-a luat.',
    'Ai promis că ajuți la curățenia sălii Regatului, dar te-a chemat cineva la o plimbare.',
    {
      brother: 'Ai primit un sfat de la un bătrân și ți se pare că exagerează.',
      sister: 'Ai primit un sfat de la o soră mai în vârstă și ți se pare că exagerează.',
    },
    'Un film cunoscut, despre care vorbesc toți, are și scene care te fac să te simți prost.',
    'Colegii fac glume pe seama cuiva care nu este de față.',
    'Cineva te contrazice în fața tuturor, deși știi că ai dreptate.',
  ],
  grave: [
    {
      brother: 'Colegii insistă să mai bei cu ei după program.',
      sister: 'La o petrecere, prietenele insistă să mai bei un pahar.',
    },
    {
      brother: 'O colegă te caută tot mai des și vrea să vă vedeți doar voi doi, seara.',
      sister: 'Un coleg te caută tot mai des și vrea să vă vedeți doar voi doi, seara.',
    },
    'Șeful îți cere să semnezi un act despre care știi că nu este adevărat și îți promite o primă.',
    {
      brother:
        'Ești singur acasă, noaptea, cu telefonul în mână, și îți apare un link care te atrage.',
      sister:
        'Ești singură acasă, noaptea, cu telefonul în mână, și îți apare un link care te atrage.',
    },
    'Cineva te-a umilit în public și ai ocazia să i-o plătești.',
    'La un botez din familie, rudele insistă să iei parte la ritualul de la biserică.',
    'Ești într-o situație medicală grea, iar rudele fac presiuni asupra ta să renunți la ce crezi.',
    'Vechii prieteni, dinainte de adevăr, te cheamă iar la petrecerile lor.',
  ],
};
