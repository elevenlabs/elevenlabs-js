import { describe, it, expect } from '@jest/globals';
import {
  sendUpstreamMessage,
  sendUpstreamMessageRequest,
  sendUpstreamMessageResponse,
} from '../../../../../../src/api/resources/speechEngineUpstream/types/SendUpstreamMessage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SendUpstreamMessage', () => {
  it('accepts branch: InitAck', () => {
    const value = {
      type: 'init_ack',
      authScheme: 'ml-dsa-44',
      sdkName: 'test-value',
      sdkVersion: 'test-value',
    } as never;
    expect(() =>
      sendUpstreamMessageResponse.parseOrThrow(sendUpstreamMessageRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentResponse', () => {
    const value = {
      type: 'agent_response',
      eventId: 1,
      content: 'test-value',
      isFinal: true,
    } as never;
    expect(() =>
      sendUpstreamMessageResponse.parseOrThrow(sendUpstreamMessageRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Pong', () => {
    const value = { type: 'pong' } as never;
    expect(() =>
      sendUpstreamMessageResponse.parseOrThrow(sendUpstreamMessageRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
