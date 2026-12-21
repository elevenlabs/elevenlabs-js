import { describe, it, expect } from '@jest/globals';
import {
  ragDocumentIndexResponseModel,
  ragDocumentIndexResponseModelRequest,
  ragDocumentIndexResponseModelResponse,
} from '../../../../src/api/types/RagDocumentIndexResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RagDocumentIndexResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      model: 'e5_mistral_7b_instruct',
      status: 'new',
      progressPercentage: 1,
      documentModelIndexUsage: { usedBytes: 1 },
    } as never;
    const wire = ragDocumentIndexResponseModelRequest.jsonOrThrow(value);
    const roundTripped = ragDocumentIndexResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      model: 'e5_mistral_7b_instruct',
      status: 'new',
      progressPercentage: 1,
      documentModelIndexUsage: { usedBytes: 1 },
    } as unknown;
    expect(() => ragDocumentIndexResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
