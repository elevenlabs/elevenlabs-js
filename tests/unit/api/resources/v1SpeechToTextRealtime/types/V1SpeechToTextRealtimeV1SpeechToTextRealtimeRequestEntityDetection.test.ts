import { describe, it, expect } from '@jest/globals';
import {
  v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection,
  v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetectionRequest,
  v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetectionResponse,
} from '../../../../../../src/api/resources/v1SpeechToTextRealtime/types/V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('V1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetection', () => {
  it('accepts branch: 0', () => {
    const value = 'test-value' as never;
    expect(() =>
      v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetectionResponse.parseOrThrow(
        v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetectionRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 1', () => {
    const value = ['test-value'] as never;
    expect(() =>
      v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetectionResponse.parseOrThrow(
        v1SpeechToTextRealtimeV1SpeechToTextRealtimeRequestEntityDetectionRequest.jsonOrThrow(
          value,
        ),
      ),
    ).not.toThrow();
  });
});
