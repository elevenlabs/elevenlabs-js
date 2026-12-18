import { describe, it, expect } from '@jest/globals';
import {
  bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost,
  bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostRequest,
  bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostResponse,
} from '../../../../../../../../src/api/resources/voices/resources/pvc/types/BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPost', () => {
  it('round-trips fully populated', () => {
    const value = { modelId: 'test-value' } as never;
    const wire = bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostRequest.jsonOrThrow(value);
    const roundTripped = bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {} as never;
    const wire = bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostRequest.jsonOrThrow(value);
    const roundTripped = bodyRunPvcTrainingV1VoicesPvcVoiceIdTrainPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
