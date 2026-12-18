import { describe, it, expect } from '@jest/globals';
import {
  sendMessageMulti,
  sendMessageMultiRequest,
  sendMessageMultiResponse,
} from '../../../../../../src/api/resources/v1TextToSpeechVoiceIdMultiStreamInput/types/SendMessageMulti';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SendMessageMulti', () => {
  it('accepts branch: InitializeConnectionMulti', () => {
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
      contextId: 'test-value',
    } as never;
    expect(() =>
      sendMessageMultiResponse.parseOrThrow(sendMessageMultiRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: InitialiseContext', () => {
    const value = {
      text: 'test-value',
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
      contextId: 'test-value',
    } as never;
    expect(() =>
      sendMessageMultiResponse.parseOrThrow(sendMessageMultiRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: SendTextMulti', () => {
    const value = { text: 'test-value', contextId: 'test-value', flush: true } as never;
    expect(() =>
      sendMessageMultiResponse.parseOrThrow(sendMessageMultiRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: FlushContext', () => {
    const value = { contextId: 'test-value', text: 'test-value', flush: true } as never;
    expect(() =>
      sendMessageMultiResponse.parseOrThrow(sendMessageMultiRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: CloseContext', () => {
    const value = { contextId: 'test-value', closeContext: true } as never;
    expect(() =>
      sendMessageMultiResponse.parseOrThrow(sendMessageMultiRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: CloseSocket', () => {
    const value = { closeSocket: true } as never;
    expect(() =>
      sendMessageMultiResponse.parseOrThrow(sendMessageMultiRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: KeepContextAlive', () => {
    const value = { text: '', contextId: 'test-value' } as never;
    expect(() =>
      sendMessageMultiResponse.parseOrThrow(sendMessageMultiRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
