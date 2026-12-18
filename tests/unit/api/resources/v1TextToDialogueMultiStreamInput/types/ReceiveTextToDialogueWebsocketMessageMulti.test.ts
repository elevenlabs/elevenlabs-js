import { describe, it, expect } from '@jest/globals';
import {
  receiveTextToDialogueWebsocketMessageMulti,
  receiveTextToDialogueWebsocketMessageMultiRequest,
  receiveTextToDialogueWebsocketMessageMultiResponse,
} from '../../../../../../src/api/resources/v1TextToDialogueMultiStreamInput/types/ReceiveTextToDialogueWebsocketMessageMulti';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceiveTextToDialogueWebsocketMessageMulti', () => {
  it('accepts branch: AudioChunkMulti', () => {
    const value = {
      audio: 'test-value',
      alignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      normalizedAlignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      contextId: 'test-value',
    } as never;
    expect(() =>
      receiveTextToDialogueWebsocketMessageMultiResponse.parseOrThrow(
        receiveTextToDialogueWebsocketMessageMultiRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: FinalAudioForTurnMulti', () => {
    const value = { isFinalAudioForTurn: true, contextId: 'test-value' } as never;
    expect(() =>
      receiveTextToDialogueWebsocketMessageMultiResponse.parseOrThrow(
        receiveTextToDialogueWebsocketMessageMultiRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: FinalMulti', () => {
    const value = { isFinal: true, contextId: 'test-value' } as never;
    expect(() =>
      receiveTextToDialogueWebsocketMessageMultiResponse.parseOrThrow(
        receiveTextToDialogueWebsocketMessageMultiRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: Error_', () => {
    const value = {
      message: 'test-value',
      error: 'test-value',
      code: 1,
      param: 'test-value',
    } as never;
    expect(() =>
      receiveTextToDialogueWebsocketMessageMultiResponse.parseOrThrow(
        receiveTextToDialogueWebsocketMessageMultiRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
