import { describe, it, expect } from '@jest/globals';
import {
  dubbingMetadataPageResponseModel,
  dubbingMetadataPageResponseModelRequest,
  dubbingMetadataPageResponseModelResponse,
} from '../../../../src/api/types/DubbingMetadataPageResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingMetadataPageResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      dubs: [
        {
          dubbingId: 'test-value',
          name: 'test-value',
          status: 'test-value',
          sourceLanguage: 'test-value',
          targetLanguages: ['test-value'],
          editable: true,
          createdAt: new Date('2024-01-01T00:00:00.000Z'),
          mediaMetadata: { contentType: 'test-value', duration: 1 },
          error: 'test-value',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = dubbingMetadataPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = dubbingMetadataPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
