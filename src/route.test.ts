import { describe, expect, it } from 'vitest';
import { parseRoute } from './route';

describe('parseRoute', () => {
  it('treats an empty hash as home', () => {
    expect(parseRoute('')).toEqual({ page: 'home' });
    expect(parseRoute('#/')).toEqual({ page: 'home' });
  });
  it('maps section anchors to home with a scroll target', () => {
    expect(parseRoute('#/contact')).toEqual({ page: 'home', scrollTo: 'contact' });
  });
  it('parses case studies', () => {
    expect(parseRoute('#/case/winexp')).toEqual({ page: 'case', id: 'winexp' });
    expect(parseRoute('#/case/casting-board/')).toEqual({ page: 'case', id: 'casting-board' });
  });
  it('falls back to missing', () => {
    expect(parseRoute('#/nope')).toEqual({ page: 'missing' });
  });
});
