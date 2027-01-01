import { newJourney } from '../../../domain/model/journey';
import { PublicPlayer } from '../../../domain/model/views';
import { storyLines } from './story-lines';

describe('storyLines', () => {
  const players = [
    { id: 'a', name: 'Ana' },
    { id: 'r', name: 'Radu' },
  ] as PublicPlayer[];
  const textsOf = (values: object) =>
    storyLines({ ...newJourney(6), ...values }, players).map(({ text }) => text);

  it('leaves out what did not happen', () => {
    expect(textsOf({})).toEqual([]);
  });

  it('counts in Romanian', () => {
    expect(textsOf({ trialsEndured: 1 })).toEqual(['Ai rezistat la o încercare.']);
    expect(textsOf({ rightAnswers: 21 })).toEqual(['Ai știut răspunsul la 21 de întrebări.']);
  });

  it('names everybody once, with how many times', () => {
    expect(textsOf({ encouraged: ['r', 'a', 'r'] })).toEqual([
      'Ai încurajat: Radu (de 2 ori), Ana.',
    ]);
  });

  it('names those who got baptized', () => {
    expect(textsOf({ baptized: ['tudor', 'anca'] })).toEqual([
      'Ai studiat Biblia până la botez cu: Tudor, Anca.',
    ]);
  });
});
