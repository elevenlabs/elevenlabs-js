import { describe, it, expect } from '@jest/globals';
import {
  responseFilter,
  responseFilterRequest,
  responseFilterResponse,
} from '../../../../src/api/types/ResponseFilter';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResponseFilter', () => {
  it('round-trips fully populated', () => {
    const value = {
      mode: 'all',
      filters: ['test-value'],
      contentType: 'application/json',
    } as never;
    const wire = responseFilterRequest.jsonOrThrow(value);
    const roundTripped = responseFilterResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mode', () => {
    const value = { filters: ['test-value'], contentType: 'application/json' } as never;
    const wire = responseFilterRequest.jsonOrThrow(value);
    const roundTripped = responseFilterResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit filters', () => {
    const value = { mode: 'all', contentType: 'application/json' } as never;
    const wire = responseFilterRequest.jsonOrThrow(value);
    const roundTripped = responseFilterResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contentType', () => {
    const value = { mode: 'all', filters: ['test-value'] } as never;
    const wire = responseFilterRequest.jsonOrThrow(value);
    const roundTripped = responseFilterResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
