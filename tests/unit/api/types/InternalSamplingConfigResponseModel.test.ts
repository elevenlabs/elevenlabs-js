import { describe, it, expect } from '@jest/globals';
import {
  internalSamplingConfigResponseModel,
  internalSamplingConfigResponseModelRequest,
  internalSamplingConfigResponseModelResponse,
} from '../../../../src/api/types/InternalSamplingConfigResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('InternalSamplingConfigResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { focus: 0, similarity: 0, stability: 0 } as never;
    const wire = internalSamplingConfigResponseModelRequest.jsonOrThrow(value);
    const roundTripped = internalSamplingConfigResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit focus', () => {
    const value = { similarity: 0, stability: 0 } as never;
    const wire = internalSamplingConfigResponseModelRequest.jsonOrThrow(value);
    const roundTripped = internalSamplingConfigResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit similarity', () => {
    const value = { focus: 0, stability: 0 } as never;
    const wire = internalSamplingConfigResponseModelRequest.jsonOrThrow(value);
    const roundTripped = internalSamplingConfigResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit stability', () => {
    const value = { focus: 0, similarity: 0 } as never;
    const wire = internalSamplingConfigResponseModelRequest.jsonOrThrow(value);
    const roundTripped = internalSamplingConfigResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
