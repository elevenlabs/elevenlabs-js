import { describe, it, expect } from '@jest/globals';
import {
  receiveTextToDialogueWebsocketMessage,
  receiveTextToDialogueWebsocketMessageRequest,
  receiveTextToDialogueWebsocketMessageResponse,
} from '../../../../../../src/api/resources/v1TextToDialogueStreamInput/types/ReceiveTextToDialogueWebsocketMessage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceiveTextToDialogueWebsocketMessage', () => {
  it('accepts branch: AudioChunk', () => {
    const value = {
      audio: 'test-value',
      alignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      normalizedAlignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
    } as never;
    expect(() =>
      receiveTextToDialogueWebsocketMessageResponse.parseOrThrow(
        receiveTextToDialogueWebsocketMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: FinalAudioForTurn', () => {
    const value = { isFinalAudioForTurn: true } as never;
    expect(() =>
      receiveTextToDialogueWebsocketMessageResponse.parseOrThrow(
        receiveTextToDialogueWebsocketMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: Final', () => {
    const value = { isFinal: true } as never;
    expect(() =>
      receiveTextToDialogueWebsocketMessageResponse.parseOrThrow(
        receiveTextToDialogueWebsocketMessageRequest.jsonOrThrow(value),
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
      receiveTextToDialogueWebsocketMessageResponse.parseOrThrow(
        receiveTextToDialogueWebsocketMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
