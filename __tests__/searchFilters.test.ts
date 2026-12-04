import { DEFAULT_FILTERS } from '../src/content/search';
import { Listing } from '../src/types/listing';
import {
  filterChips,
  isPriceRangeValid,
  matchesFilters,
  parsePrice,
  sortListings,
  withoutFilter,
} from '../src/utils/searchFilters';

const listing = (overrides: Partial<Listing>): Listing =>
  ({
    id: 'l',
    price: 100,
    condition: 'used',
    createdAt: '2026-10-01T00:00:00Z',
    ...overrides,
  } as Listing);

describe('filterChips', () => {
  it('shows nothing for the defaults', () => {
    expect(filterChips(DEFAULT_FILTERS)).toEqual([]);
  });

  it('labels a full price range, condition and non-default sort', () => {
    const chips = filterChips({
      minPrice: 100,
      maxPrice: 500,
      condition: 'used',
      sort: 'priceAsc',
    });
    expect(chips.map(chip => chip.label)).toEqual([
      'Price: 100–500',
      'Used',
      'Price: Low to High',
    ]);
  });

  it('labels open-ended price ranges', () => {
    expect(filterChips({ ...DEFAULT_FILTERS, minPrice: 100 })[0].label).toBe(
      'Price: 100+',
    );
    expect(filterChips({ ...DEFAULT_FILTERS, maxPrice: 50 })[0].label).toBe(
      'Price: up to 50',
    );
  });
});

describe('withoutFilter', () => {
  it('clears both price bounds together', () => {
    const next = withoutFilter(
      { ...DEFAULT_FILTERS, minPrice: 1, maxPrice: 2 },
      'price',
    );
    expect(next).toEqual(DEFAULT_FILTERS);
  });
});

describe('price input', () => {
  it.each([
    ['1,500', 1500],
    ['', null],
    ['abc', null],
  ])('parses %p as %p', (input, expected) => {
    expect(parsePrice(input)).toBe(expected);
  });

  it('rejects a max below the min', () => {
    expect(
      isPriceRangeValid({ ...DEFAULT_FILTERS, minPrice: 500, maxPrice: 100 }),
    ).toBe(false);
    expect(isPriceRangeValid({ ...DEFAULT_FILTERS, minPrice: 500 })).toBe(true);
  });
});

describe('matchesFilters', () => {
  it('applies price bounds inclusively and condition exactly', () => {
    const filters = {
      ...DEFAULT_FILTERS,
      minPrice: 100,
      maxPrice: 200,
      condition: 'used' as const,
    };
    expect(matchesFilters(listing({ price: 100 }), filters)).toBe(true);
    expect(matchesFilters(listing({ price: 201 }), filters)).toBe(false);
    expect(matchesFilters(listing({ condition: 'new' }), filters)).toBe(false);
  });
});

describe('sortListings', () => {
  const cheapOld = listing({ id: 'a', price: 10, createdAt: '2026-01-01' });
  const dearNew = listing({ id: 'b', price: 90, createdAt: '2026-09-01' });

  it('orders by price either way', () => {
    expect(sortListings([dearNew, cheapOld], 'priceAsc')[0].id).toBe('a');
    expect(sortListings([cheapOld, dearNew], 'priceDesc')[0].id).toBe('b');
  });

  it('puts the newest first by default', () => {
    expect(sortListings([cheapOld, dearNew], 'newest')[0].id).toBe('b');
  });
});
