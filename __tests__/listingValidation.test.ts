import { categoryPath } from '../src/content/categories';
import { formatMediaCount } from '../src/utils/format';
import {
  digitsOnly,
  validateCarYear,
  validatePrice,
} from '../src/utils/validation';

describe('listing validation', () => {
  it('keeps only digits', () => {
    expect(digitsOnly('AED 4,500')).toBe('4500');
  });

  it.each([
    ['', 'Price is required'],
    ['0', 'Enter a price above 0'],
    ['4500', undefined],
  ])('validates price %p', (value, expected) => {
    expect(validatePrice(value)).toBe(expected);
  });

  it.each([
    ['', 'Year is required'],
    ['199', 'Enter a year between 1950 and 2027'],
    ['1949', 'Enter a year between 1950 and 2027'],
    ['2028', 'Enter a year between 1950 and 2027'],
    ['2020', undefined],
  ])('validates car year %p', (value, expected) => {
    expect(validateCarYear(value, 1950, 2027)).toBe(expected);
  });
});

describe('listing summaries', () => {
  it('counts photos and video', () => {
    expect(formatMediaCount(1, 0)).toBe('1 Photo');
    expect(formatMediaCount(8, 1)).toBe('8 Photos - 1 Video');
  });

  it('joins category and subcategory names', () => {
    expect(categoryPath('cars', 'sedans')).toBe('Cars · Sedans');
    expect(categoryPath('cars', null)).toBe('Cars');
  });
});
