import { describe, it, expect } from '@jest/globals';
import {
  bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost,
  bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostRequest,
  bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostResponse,
} from '../../../../../../../../../../src/api/resources/voices/resources/pvc/resources/samples/types/BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPost', () => {
  it('round-trips fully populated', () => {
    const value = { files: [new ArrayBuffer(0)], removeBackgroundNoise: true } as never;
    const wire = bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit removeBackgroundNoise', () => {
    const value = { files: [new ArrayBuffer(0)] } as never;
    const wire = bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyAddSamplesToPvcVoiceV1VoicesPvcVoiceIdSamplesPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
