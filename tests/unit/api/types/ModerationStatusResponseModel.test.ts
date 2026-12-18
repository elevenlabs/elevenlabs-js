import { describe, it, expect } from '@jest/globals';
import {
  moderationStatusResponseModel,
  moderationStatusResponseModelRequest,
  moderationStatusResponseModelResponse,
} from '../../../../src/api/types/ModerationStatusResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ModerationStatusResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      isInProbation: true,
      enterpriseCheckNogoVoice: true,
      enterpriseCheckBlockNogoVoice: true,
      neverLiveModerate: true,
      nogoVoiceSimilarVoiceUploadCount: 1,
      enterpriseBackgroundModerationEnabled: true,
      isIvcCaptchaRequired: true,
      safetyStatus: 'appeal_approved',
      warningStatus: 'warning',
      onWatchlist: true,
    } as never;
    const wire = moderationStatusResponseModelRequest.jsonOrThrow(value);
    const roundTripped = moderationStatusResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit safetyStatus', () => {
    const value = {
      isInProbation: true,
      enterpriseCheckNogoVoice: true,
      enterpriseCheckBlockNogoVoice: true,
      neverLiveModerate: true,
      nogoVoiceSimilarVoiceUploadCount: 1,
      enterpriseBackgroundModerationEnabled: true,
      isIvcCaptchaRequired: true,
      warningStatus: 'warning',
      onWatchlist: true,
    } as never;
    const wire = moderationStatusResponseModelRequest.jsonOrThrow(value);
    const roundTripped = moderationStatusResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit warningStatus', () => {
    const value = {
      isInProbation: true,
      enterpriseCheckNogoVoice: true,
      enterpriseCheckBlockNogoVoice: true,
      neverLiveModerate: true,
      nogoVoiceSimilarVoiceUploadCount: 1,
      enterpriseBackgroundModerationEnabled: true,
      isIvcCaptchaRequired: true,
      safetyStatus: 'appeal_approved',
      onWatchlist: true,
    } as never;
    const wire = moderationStatusResponseModelRequest.jsonOrThrow(value);
    const roundTripped = moderationStatusResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric nogoVoiceSimilarVoiceUploadCount', () => {
    const value = {
      isInProbation: true,
      enterpriseCheckNogoVoice: true,
      enterpriseCheckBlockNogoVoice: true,
      neverLiveModerate: true,
      nogoVoiceSimilarVoiceUploadCount: 'not-a-number',
      enterpriseBackgroundModerationEnabled: true,
      isIvcCaptchaRequired: true,
      safetyStatus: 'appeal_approved',
      warningStatus: 'warning',
      onWatchlist: true,
    } as unknown;
    expect(() => moderationStatusResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
