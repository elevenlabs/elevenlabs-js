import { describe, it, expect } from '@jest/globals';
import {
  projectVoiceResponseModel,
  projectVoiceResponseModelRequest,
  projectVoiceResponseModelResponse,
} from '../../../../src/api/types/ProjectVoiceResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ProjectVoiceResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      projectVoiceRefId: 'test-value',
      voiceId: 'test-value',
      alias: 'test-value',
      stability: 1,
      similarityBoost: 1,
      style: 1,
      isPinned: true,
      useSpeakerBoost: true,
      volumeGain: 1,
      speed: 1,
    } as never;
    const wire = projectVoiceResponseModelRequest.jsonOrThrow(value);
    const roundTripped = projectVoiceResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string projectVoiceRefId', () => {
    const value = {
      projectVoiceRefId: 42,
      voiceId: 'test-value',
      alias: 'test-value',
      stability: 1,
      similarityBoost: 1,
      style: 1,
      isPinned: true,
      useSpeakerBoost: true,
      volumeGain: 1,
      speed: 1,
    } as unknown;
    expect(() => projectVoiceResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
