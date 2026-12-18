import { describe, it, expect } from '@jest/globals';
import {
  bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost,
  bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostRequest,
  bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostResponse,
} from '../../../../../../../../../../../../src/api/resources/voices/resources/pvc/resources/verification/resources/captcha/types/BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPost', () => {
  it('round-trips fully populated', () => {
    const value = { recording: new ArrayBuffer(0) } as never;
    const wire = bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyVerifyPvcVoiceCaptchaV1VoicesPvcVoiceIdCaptchaPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
