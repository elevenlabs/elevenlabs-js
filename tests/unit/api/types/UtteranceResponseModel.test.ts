import { describe, it, expect } from '@jest/globals';
import {
  utteranceResponseModel,
  utteranceResponseModelRequest,
  utteranceResponseModelResponse,
} from '../../../../src/api/types/UtteranceResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UtteranceResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { start: 1, end: 1 } as never;
    const wire = utteranceResponseModelRequest.jsonOrThrow(value);
    const roundTripped = utteranceResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric start', () => {
    const value = { start: 'not-a-number', end: 1 } as unknown;
    expect(() => utteranceResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
