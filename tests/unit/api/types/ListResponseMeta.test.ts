import { describe, it, expect } from '@jest/globals';
import {
  listResponseMeta,
  listResponseMetaRequest,
  listResponseMetaResponse,
} from '../../../../src/api/types/ListResponseMeta';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListResponseMeta', () => {
  it('round-trips fully populated', () => {
    const value = { total: 1, page: 1, pageSize: 1 } as never;
    const wire = listResponseMetaRequest.jsonOrThrow(value);
    const roundTripped = listResponseMetaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit total', () => {
    const value = { page: 1, pageSize: 1 } as never;
    const wire = listResponseMetaRequest.jsonOrThrow(value);
    const roundTripped = listResponseMetaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit page', () => {
    const value = { total: 1, pageSize: 1 } as never;
    const wire = listResponseMetaRequest.jsonOrThrow(value);
    const roundTripped = listResponseMetaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pageSize', () => {
    const value = { total: 1, page: 1 } as never;
    const wire = listResponseMetaRequest.jsonOrThrow(value);
    const roundTripped = listResponseMetaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
