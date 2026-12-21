import { describe, it, expect } from '@jest/globals';
import {
  postAgentHoldAudioResponseModel,
  postAgentHoldAudioResponseModelRequest,
  postAgentHoldAudioResponseModelResponse,
} from '../../../../src/api/types/PostAgentHoldAudioResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PostAgentHoldAudioResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentId: 'test-value',
      holdAudio: {
        audioPath: 'test-value',
        audioUrl: 'test-value',
        originalFilename: 'test-value',
        durationSecs: 1,
        sizeBytes: 1,
      },
    } as never;
    const wire = postAgentHoldAudioResponseModelRequest.jsonOrThrow(value);
    const roundTripped = postAgentHoldAudioResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = {
      agentId: 42,
      holdAudio: {
        audioPath: 'test-value',
        audioUrl: 'test-value',
        originalFilename: 'test-value',
        durationSecs: 1,
        sizeBytes: 1,
      },
    } as unknown;
    expect(() => postAgentHoldAudioResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
