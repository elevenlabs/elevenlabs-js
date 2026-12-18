import { describe, it, expect } from '@jest/globals';
import {
  bodyCreatePodcastV1StudioPodcastsPost,
  bodyCreatePodcastV1StudioPodcastsPostRequest,
  bodyCreatePodcastV1StudioPodcastsPostResponse,
} from '../../../../../../src/api/resources/studio/types/BodyCreatePodcastV1StudioPodcastsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreatePodcastV1StudioPodcastsPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      modelId: 'test-value',
      mode: {
        conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
        type: 'conversation',
      },
      source: { type: 'text', text: 'test-value' },
      qualityPreset: 'standard',
      durationScale: 'short',
      language: 'test-value',
      intro: 'test-value',
      outro: 'test-value',
      instructionsPrompt: 'test-value',
      highlights: ['test-value'],
      callbackUrl: 'test-value',
      applyTextNormalization: 'auto',
    } as never;
    const wire = bodyCreatePodcastV1StudioPodcastsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreatePodcastV1StudioPodcastsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit qualityPreset', () => {
    const value = {
      modelId: 'test-value',
      mode: {
        conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
        type: 'conversation',
      },
      source: { type: 'text', text: 'test-value' },
      durationScale: 'short',
      language: 'test-value',
      intro: 'test-value',
      outro: 'test-value',
      instructionsPrompt: 'test-value',
      highlights: ['test-value'],
      callbackUrl: 'test-value',
      applyTextNormalization: 'auto',
    } as never;
    const wire = bodyCreatePodcastV1StudioPodcastsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreatePodcastV1StudioPodcastsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit durationScale', () => {
    const value = {
      modelId: 'test-value',
      mode: {
        conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
        type: 'conversation',
      },
      source: { type: 'text', text: 'test-value' },
      qualityPreset: 'standard',
      language: 'test-value',
      intro: 'test-value',
      outro: 'test-value',
      instructionsPrompt: 'test-value',
      highlights: ['test-value'],
      callbackUrl: 'test-value',
      applyTextNormalization: 'auto',
    } as never;
    const wire = bodyCreatePodcastV1StudioPodcastsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreatePodcastV1StudioPodcastsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      modelId: 'test-value',
      mode: {
        conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
        type: 'conversation',
      },
      source: { type: 'text', text: 'test-value' },
      qualityPreset: 'standard',
      durationScale: 'short',
      intro: 'test-value',
      outro: 'test-value',
      instructionsPrompt: 'test-value',
      highlights: ['test-value'],
      callbackUrl: 'test-value',
      applyTextNormalization: 'auto',
    } as never;
    const wire = bodyCreatePodcastV1StudioPodcastsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreatePodcastV1StudioPodcastsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit intro', () => {
    const value = {
      modelId: 'test-value',
      mode: {
        conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
        type: 'conversation',
      },
      source: { type: 'text', text: 'test-value' },
      qualityPreset: 'standard',
      durationScale: 'short',
      language: 'test-value',
      outro: 'test-value',
      instructionsPrompt: 'test-value',
      highlights: ['test-value'],
      callbackUrl: 'test-value',
      applyTextNormalization: 'auto',
    } as never;
    const wire = bodyCreatePodcastV1StudioPodcastsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreatePodcastV1StudioPodcastsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outro', () => {
    const value = {
      modelId: 'test-value',
      mode: {
        conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
        type: 'conversation',
      },
      source: { type: 'text', text: 'test-value' },
      qualityPreset: 'standard',
      durationScale: 'short',
      language: 'test-value',
      intro: 'test-value',
      instructionsPrompt: 'test-value',
      highlights: ['test-value'],
      callbackUrl: 'test-value',
      applyTextNormalization: 'auto',
    } as never;
    const wire = bodyCreatePodcastV1StudioPodcastsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreatePodcastV1StudioPodcastsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit instructionsPrompt', () => {
    const value = {
      modelId: 'test-value',
      mode: {
        conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
        type: 'conversation',
      },
      source: { type: 'text', text: 'test-value' },
      qualityPreset: 'standard',
      durationScale: 'short',
      language: 'test-value',
      intro: 'test-value',
      outro: 'test-value',
      highlights: ['test-value'],
      callbackUrl: 'test-value',
      applyTextNormalization: 'auto',
    } as never;
    const wire = bodyCreatePodcastV1StudioPodcastsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreatePodcastV1StudioPodcastsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit highlights', () => {
    const value = {
      modelId: 'test-value',
      mode: {
        conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
        type: 'conversation',
      },
      source: { type: 'text', text: 'test-value' },
      qualityPreset: 'standard',
      durationScale: 'short',
      language: 'test-value',
      intro: 'test-value',
      outro: 'test-value',
      instructionsPrompt: 'test-value',
      callbackUrl: 'test-value',
      applyTextNormalization: 'auto',
    } as never;
    const wire = bodyCreatePodcastV1StudioPodcastsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreatePodcastV1StudioPodcastsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callbackUrl', () => {
    const value = {
      modelId: 'test-value',
      mode: {
        conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
        type: 'conversation',
      },
      source: { type: 'text', text: 'test-value' },
      qualityPreset: 'standard',
      durationScale: 'short',
      language: 'test-value',
      intro: 'test-value',
      outro: 'test-value',
      instructionsPrompt: 'test-value',
      highlights: ['test-value'],
      applyTextNormalization: 'auto',
    } as never;
    const wire = bodyCreatePodcastV1StudioPodcastsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreatePodcastV1StudioPodcastsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit applyTextNormalization', () => {
    const value = {
      modelId: 'test-value',
      mode: {
        conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
        type: 'conversation',
      },
      source: { type: 'text', text: 'test-value' },
      qualityPreset: 'standard',
      durationScale: 'short',
      language: 'test-value',
      intro: 'test-value',
      outro: 'test-value',
      instructionsPrompt: 'test-value',
      highlights: ['test-value'],
      callbackUrl: 'test-value',
    } as never;
    const wire = bodyCreatePodcastV1StudioPodcastsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyCreatePodcastV1StudioPodcastsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string modelId', () => {
    const value = {
      modelId: 42,
      mode: {
        conversation: { hostVoiceId: 'test-value', guestVoiceId: 'test-value' },
        type: 'conversation',
      },
      source: { type: 'text', text: 'test-value' },
      qualityPreset: 'standard',
      durationScale: 'short',
      language: 'test-value',
      intro: 'test-value',
      outro: 'test-value',
      instructionsPrompt: 'test-value',
      highlights: ['test-value'],
      callbackUrl: 'test-value',
      applyTextNormalization: 'auto',
    } as unknown;
    expect(() => bodyCreatePodcastV1StudioPodcastsPostRequest.jsonOrThrow(value)).toThrow();
  });
});
