import { describe, it, expect } from '@jest/globals';
import {
  receiveUpstreamMessage,
  receiveUpstreamMessageRequest,
  receiveUpstreamMessageResponse,
} from '../../../../../../src/api/resources/speechEngineUpstream/types/ReceiveUpstreamMessage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceiveUpstreamMessage', () => {
  it('accepts branch: Init', () => {
    const value = { type: 'init', conversationId: 'test-value' } as never;
    expect(() =>
      receiveUpstreamMessageResponse.parseOrThrow(receiveUpstreamMessageRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: UserTranscript', () => {
    const value = {
      type: 'user_transcript',
      eventId: 1,
      userTranscript: [{ role: 'test-value', content: 'test-value' }],
    } as never;
    expect(() =>
      receiveUpstreamMessageResponse.parseOrThrow(receiveUpstreamMessageRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Ping', () => {
    const value = { type: 'ping' } as never;
    expect(() =>
      receiveUpstreamMessageResponse.parseOrThrow(receiveUpstreamMessageRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Close', () => {
    const value = { type: 'close' } as never;
    expect(() =>
      receiveUpstreamMessageResponse.parseOrThrow(receiveUpstreamMessageRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: SpeechEngineError', () => {
    const value = { type: 'error', message: 'test-value' } as never;
    expect(() =>
      receiveUpstreamMessageResponse.parseOrThrow(receiveUpstreamMessageRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
