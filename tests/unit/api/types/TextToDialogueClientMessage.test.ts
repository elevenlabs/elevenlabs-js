import { describe, it, expect } from '@jest/globals';
import {
  textToDialogueClientMessage,
  textToDialogueClientMessageRequest,
  textToDialogueClientMessageResponse,
} from '../../../../src/api/types/TextToDialogueClientMessage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TextToDialogueClientMessage', () => {
  it('round-trips fully populated', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value', newTurn: true }],
      flush: true,
      closeSocket: true,
      keepAlive: true,
      xiApiKey: 'test-value',
      authorization: 'test-value',
      singleUseToken: 'test-value',
      voices: ['test-value'],
      voiceSettings: { stability: 0, similarity: 0, cloneStrength: 0 },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
    } as never;
    const wire = textToDialogueClientMessageRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueClientMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit inputs', () => {
    const value = {
      flush: true,
      closeSocket: true,
      keepAlive: true,
      xiApiKey: 'test-value',
      authorization: 'test-value',
      singleUseToken: 'test-value',
      voices: ['test-value'],
      voiceSettings: { stability: 0, similarity: 0, cloneStrength: 0 },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
    } as never;
    const wire = textToDialogueClientMessageRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueClientMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit flush', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value', newTurn: true }],
      closeSocket: true,
      keepAlive: true,
      xiApiKey: 'test-value',
      authorization: 'test-value',
      singleUseToken: 'test-value',
      voices: ['test-value'],
      voiceSettings: { stability: 0, similarity: 0, cloneStrength: 0 },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
    } as never;
    const wire = textToDialogueClientMessageRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueClientMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit closeSocket', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value', newTurn: true }],
      flush: true,
      keepAlive: true,
      xiApiKey: 'test-value',
      authorization: 'test-value',
      singleUseToken: 'test-value',
      voices: ['test-value'],
      voiceSettings: { stability: 0, similarity: 0, cloneStrength: 0 },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
    } as never;
    const wire = textToDialogueClientMessageRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueClientMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit keepAlive', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value', newTurn: true }],
      flush: true,
      closeSocket: true,
      xiApiKey: 'test-value',
      authorization: 'test-value',
      singleUseToken: 'test-value',
      voices: ['test-value'],
      voiceSettings: { stability: 0, similarity: 0, cloneStrength: 0 },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
    } as never;
    const wire = textToDialogueClientMessageRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueClientMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit xiApiKey', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value', newTurn: true }],
      flush: true,
      closeSocket: true,
      keepAlive: true,
      authorization: 'test-value',
      singleUseToken: 'test-value',
      voices: ['test-value'],
      voiceSettings: { stability: 0, similarity: 0, cloneStrength: 0 },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
    } as never;
    const wire = textToDialogueClientMessageRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueClientMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit authorization', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value', newTurn: true }],
      flush: true,
      closeSocket: true,
      keepAlive: true,
      xiApiKey: 'test-value',
      singleUseToken: 'test-value',
      voices: ['test-value'],
      voiceSettings: { stability: 0, similarity: 0, cloneStrength: 0 },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
    } as never;
    const wire = textToDialogueClientMessageRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueClientMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit singleUseToken', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value', newTurn: true }],
      flush: true,
      closeSocket: true,
      keepAlive: true,
      xiApiKey: 'test-value',
      authorization: 'test-value',
      voices: ['test-value'],
      voiceSettings: { stability: 0, similarity: 0, cloneStrength: 0 },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
    } as never;
    const wire = textToDialogueClientMessageRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueClientMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voices', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value', newTurn: true }],
      flush: true,
      closeSocket: true,
      keepAlive: true,
      xiApiKey: 'test-value',
      authorization: 'test-value',
      singleUseToken: 'test-value',
      voiceSettings: { stability: 0, similarity: 0, cloneStrength: 0 },
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
    } as never;
    const wire = textToDialogueClientMessageRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueClientMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceSettings', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value', newTurn: true }],
      flush: true,
      closeSocket: true,
      keepAlive: true,
      xiApiKey: 'test-value',
      authorization: 'test-value',
      singleUseToken: 'test-value',
      voices: ['test-value'],
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
    } as never;
    const wire = textToDialogueClientMessageRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueClientMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pronunciationDictionaryLocators', () => {
    const value = {
      inputs: [{ text: 'test-value', voiceId: 'test-value', newTurn: true }],
      flush: true,
      closeSocket: true,
      keepAlive: true,
      xiApiKey: 'test-value',
      authorization: 'test-value',
      singleUseToken: 'test-value',
      voices: ['test-value'],
      voiceSettings: { stability: 0, similarity: 0, cloneStrength: 0 },
    } as never;
    const wire = textToDialogueClientMessageRequest.jsonOrThrow(value);
    const roundTripped = textToDialogueClientMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
