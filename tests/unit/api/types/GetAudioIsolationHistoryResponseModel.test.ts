import { describe, it, expect } from '@jest/globals';
import {
  getAudioIsolationHistoryResponseModel,
  getAudioIsolationHistoryResponseModelRequest,
  getAudioIsolationHistoryResponseModelResponse,
} from '../../../../src/api/types/GetAudioIsolationHistoryResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetAudioIsolationHistoryResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      items: [
        {
          id: 'test-value',
          title: 'test-value',
          createdAtUnix: 1,
          format: 'test-value',
          durationSeconds: 1,
          downloadUrl: 'test-value',
          iconUrl: 'test-value',
          sourceVideoUrl: 'test-value',
          supportsVideo: true,
          processing: true,
          videoProcessingFailed: true,
          previewB64: 'test-value',
        },
      ],
      hasMore: true,
    } as never;
    const wire = getAudioIsolationHistoryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getAudioIsolationHistoryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
