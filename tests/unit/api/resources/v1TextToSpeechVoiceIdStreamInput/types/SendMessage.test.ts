import { describe, it, expect } from '@jest/globals';
import {
  sendMessage,
  sendMessageRequest,
  sendMessageResponse,
} from '../../../../../../src/api/resources/v1TextToSpeechVoiceIdStreamInput/types/SendMessage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SendMessage', () => {
  it('accepts branch: InitializeConnection', () => {
    const value = {
      text: ' ',
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      generationConfig: { chunkLengthSchedule: [1] },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      xiApiKey: 'test-value',
      authorization: 'test-value',
    } as never;
    expect(() =>
      sendMessageResponse.parseOrThrow(sendMessageRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: SendText', () => {
    const value = {
      text: 'test-value',
      tryTriggerGeneration: true,
      voiceSettings: {
        stability: 1,
        similarityBoost: 1,
        style: 1,
        useSpeakerBoost: true,
        speed: 1,
      },
      generationConfig: { chunkLengthSchedule: [1] },
      flush: true,
    } as never;
    expect(() =>
      sendMessageResponse.parseOrThrow(sendMessageRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: CloseConnection', () => {
    const value = { text: '' } as never;
    expect(() =>
      sendMessageResponse.parseOrThrow(sendMessageRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
