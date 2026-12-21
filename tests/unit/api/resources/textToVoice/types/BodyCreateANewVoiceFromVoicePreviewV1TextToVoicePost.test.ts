import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost,
  bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostRequest,
  bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostResponse,
} from '../../../../../../src/api/resources/textToVoice/types/BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateANewVoiceFromVoicePreviewV1TextToVoicePost', () => {
  it('round-trips fully populated', () => {
    const value = {
      voiceName: 'test-value',
      voiceDescription: 'test-value',
      generatedVoiceId: 'test-value',
      labels: { key: 'test-value' },
      playedNotSelectedVoiceIds: ['test-value'],
    } as never;
    const wire = bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit labels', () => {
    const value = {
      voiceName: 'test-value',
      voiceDescription: 'test-value',
      generatedVoiceId: 'test-value',
      playedNotSelectedVoiceIds: ['test-value'],
    } as never;
    const wire = bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit playedNotSelectedVoiceIds', () => {
    const value = {
      voiceName: 'test-value',
      voiceDescription: 'test-value',
      generatedVoiceId: 'test-value',
      labels: { key: 'test-value' },
    } as never;
    const wire = bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string voiceName', () => {
    const value = {
      voiceName: 42,
      voiceDescription: 'test-value',
      generatedVoiceId: 'test-value',
      labels: { key: 'test-value' },
      playedNotSelectedVoiceIds: ['test-value'],
    } as unknown;
    expect(() =>
      bodyCreateANewVoiceFromVoicePreviewV1TextToVoicePostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
