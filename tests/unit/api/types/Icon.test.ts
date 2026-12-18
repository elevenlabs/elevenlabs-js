import { describe, it, expect } from '@jest/globals';
import { icon, iconRequest, iconResponse } from '../../../../src/api/types/Icon';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('Icon', () => {
  it('round-trips fully populated', () => {
    const value = {
      src: 'test-value',
      mimeType: 'test-value',
      sizes: ['test-value'],
      theme: 'light',
    } as never;
    const wire = iconRequest.jsonOrThrow(value);
    const roundTripped = iconResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mimeType', () => {
    const value = { src: 'test-value', sizes: ['test-value'], theme: 'light' } as never;
    const wire = iconRequest.jsonOrThrow(value);
    const roundTripped = iconResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sizes', () => {
    const value = { src: 'test-value', mimeType: 'test-value', theme: 'light' } as never;
    const wire = iconRequest.jsonOrThrow(value);
    const roundTripped = iconResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit theme', () => {
    const value = { src: 'test-value', mimeType: 'test-value', sizes: ['test-value'] } as never;
    const wire = iconRequest.jsonOrThrow(value);
    const roundTripped = iconResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string src', () => {
    const value = {
      src: 42,
      mimeType: 'test-value',
      sizes: ['test-value'],
      theme: 'light',
    } as unknown;
    expect(() => iconRequest.jsonOrThrow(value)).toThrow();
  });
});
