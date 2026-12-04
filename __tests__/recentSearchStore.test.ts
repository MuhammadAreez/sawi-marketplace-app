import { MAX_RECENT_SEARCHES } from '../src/content/search';
import { useRecentSearchStore } from '../src/store/recentSearchStore';

const store = () => useRecentSearchStore.getState();

describe('recentSearchStore', () => {
  beforeEach(() => store().clear());

  it('puts the latest search first without duplicates', () => {
    store().add('PS5');
    store().add('iPhone 13');
    store().add('ps5');
    expect(store().queries).toEqual(['ps5', 'iPhone 13']);
  });

  it('keeps only the most recent searches', () => {
    for (let i = 0; i < MAX_RECENT_SEARCHES + 3; i++) store().add(`q${i}`);
    expect(store().queries).toHaveLength(MAX_RECENT_SEARCHES);
    expect(store().queries[0]).toBe(`q${MAX_RECENT_SEARCHES + 2}`);
  });

  it('removes a search regardless of case', () => {
    store().add('Office Chair');
    store().remove('office chair');
    expect(store().queries).toEqual([]);
  });
});
