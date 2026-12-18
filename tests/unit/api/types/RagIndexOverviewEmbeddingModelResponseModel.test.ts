import { describe, it, expect } from '@jest/globals';
import {
  ragIndexOverviewEmbeddingModelResponseModel,
  ragIndexOverviewEmbeddingModelResponseModelRequest,
  ragIndexOverviewEmbeddingModelResponseModelResponse,
} from '../../../../src/api/types/RagIndexOverviewEmbeddingModelResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RagIndexOverviewEmbeddingModelResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { model: 'e5_mistral_7b_instruct', usedBytes: 1 } as never;
    const wire = ragIndexOverviewEmbeddingModelResponseModelRequest.jsonOrThrow(value);
    const roundTripped = ragIndexOverviewEmbeddingModelResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric usedBytes', () => {
    const value = { model: 'e5_mistral_7b_instruct', usedBytes: 'not-a-number' } as unknown;
    expect(() => ragIndexOverviewEmbeddingModelResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
