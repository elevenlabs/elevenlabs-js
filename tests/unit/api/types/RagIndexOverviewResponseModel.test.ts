import { describe, it, expect } from '@jest/globals';
import {
  ragIndexOverviewResponseModel,
  ragIndexOverviewResponseModelRequest,
  ragIndexOverviewResponseModelResponse,
} from '../../../../src/api/types/RagIndexOverviewResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RagIndexOverviewResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      totalUsedBytes: 1,
      totalMaxBytes: 1,
      models: [{ model: 'e5_mistral_7b_instruct', usedBytes: 1 }],
    } as never;
    const wire = ragIndexOverviewResponseModelRequest.jsonOrThrow(value);
    const roundTripped = ragIndexOverviewResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric totalUsedBytes', () => {
    const value = {
      totalUsedBytes: 'not-a-number',
      totalMaxBytes: 1,
      models: [{ model: 'e5_mistral_7b_instruct', usedBytes: 1 }],
    } as unknown;
    expect(() => ragIndexOverviewResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
