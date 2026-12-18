import { describe, it, expect } from '@jest/globals';
import {
  languagePresetOutput,
  languagePresetOutputRequest,
  languagePresetOutputResponse,
} from '../../../../src/api/types/LanguagePresetOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LanguagePresetOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      overrides: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      firstMessageTranslation: { sourceHash: 'test-value', text: 'test-value' },
      softTimeoutTranslation: { sourceHash: 'test-value', text: 'test-value' },
      noisyEnvironmentMessageTranslation: { sourceHash: 'test-value', text: 'test-value' },
    } as never;
    const wire = languagePresetOutputRequest.jsonOrThrow(value);
    const roundTripped = languagePresetOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit firstMessageTranslation', () => {
    const value = {
      overrides: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      softTimeoutTranslation: { sourceHash: 'test-value', text: 'test-value' },
      noisyEnvironmentMessageTranslation: { sourceHash: 'test-value', text: 'test-value' },
    } as never;
    const wire = languagePresetOutputRequest.jsonOrThrow(value);
    const roundTripped = languagePresetOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit softTimeoutTranslation', () => {
    const value = {
      overrides: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      firstMessageTranslation: { sourceHash: 'test-value', text: 'test-value' },
      noisyEnvironmentMessageTranslation: { sourceHash: 'test-value', text: 'test-value' },
    } as never;
    const wire = languagePresetOutputRequest.jsonOrThrow(value);
    const roundTripped = languagePresetOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit noisyEnvironmentMessageTranslation', () => {
    const value = {
      overrides: {
        asr: { keywords: ['test-value'] },
        turn: { noisyEnvironmentMessage: 'test-value' },
        tts: {
          voiceId: 'test-value',
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
        },
        conversation: { textOnly: true, maxDurationSeconds: 1 },
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          maxConversationDurationMessage: 'test-value',
        },
      },
      firstMessageTranslation: { sourceHash: 'test-value', text: 'test-value' },
      softTimeoutTranslation: { sourceHash: 'test-value', text: 'test-value' },
    } as never;
    const wire = languagePresetOutputRequest.jsonOrThrow(value);
    const roundTripped = languagePresetOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
