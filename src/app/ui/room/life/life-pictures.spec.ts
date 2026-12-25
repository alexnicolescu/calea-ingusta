import { LIFE_EVENTS } from '../../../domain/content/life-events';
import { LIFE_PICTURES } from './life-pictures';

describe('the pictures of life events', () => {
  it('exist for every event and for nothing else', () => {
    expect(Object.keys(LIFE_PICTURES).sort()).toEqual(LIFE_EVENTS.map(({ id }) => id).sort());
  });
});
