import { describe, it, expect } from '@jest/globals';
import {
  eraseUserMemoryResponseModel,
  eraseUserMemoryResponseModelRequest,
  eraseUserMemoryResponseModelResponse,
} from '../../../../src/api/types/EraseUserMemoryResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EraseUserMemoryResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { erasedAtUnixSecs: 1, optedOut: true } as never;
    const wire = eraseUserMemoryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = eraseUserMemoryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric erasedAtUnixSecs', () => {
    const value = { erasedAtUnixSecs: 'not-a-number', optedOut: true } as unknown;
    expect(() => eraseUserMemoryResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
