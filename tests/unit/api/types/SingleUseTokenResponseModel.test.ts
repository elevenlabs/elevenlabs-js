import { describe, it, expect } from '@jest/globals';
import {
  singleUseTokenResponseModel,
  singleUseTokenResponseModelRequest,
  singleUseTokenResponseModelResponse,
} from '../../../../src/api/types/SingleUseTokenResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SingleUseTokenResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { token: 'test-value' } as never;
    const wire = singleUseTokenResponseModelRequest.jsonOrThrow(value);
    const roundTripped = singleUseTokenResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string token', () => {
    const value = { token: 42 } as unknown;
    expect(() => singleUseTokenResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
