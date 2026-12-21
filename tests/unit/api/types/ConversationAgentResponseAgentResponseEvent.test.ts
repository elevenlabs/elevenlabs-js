import { describe, it, expect } from '@jest/globals';
import {
  conversationAgentResponseAgentResponseEvent,
  conversationAgentResponseAgentResponseEventRequest,
  conversationAgentResponseAgentResponseEventResponse,
} from '../../../../src/api/types/ConversationAgentResponseAgentResponseEvent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationAgentResponseAgentResponseEvent', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentResponse: 'test-value',
      eventId: 1,
      responseId: 'test-value',
      inResponseToIds: ['test-value'],
      responseType: 'text',
      attachments: [{ url: 'test-value', name: 'test-value', mimeType: 'test-value' }],
    } as never;
    const wire = conversationAgentResponseAgentResponseEventRequest.jsonOrThrow(value);
    const roundTripped = conversationAgentResponseAgentResponseEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit inResponseToIds', () => {
    const value = {
      agentResponse: 'test-value',
      eventId: 1,
      responseId: 'test-value',
      responseType: 'text',
      attachments: [{ url: 'test-value', name: 'test-value', mimeType: 'test-value' }],
    } as never;
    const wire = conversationAgentResponseAgentResponseEventRequest.jsonOrThrow(value);
    const roundTripped = conversationAgentResponseAgentResponseEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseType', () => {
    const value = {
      agentResponse: 'test-value',
      eventId: 1,
      responseId: 'test-value',
      inResponseToIds: ['test-value'],
      attachments: [{ url: 'test-value', name: 'test-value', mimeType: 'test-value' }],
    } as never;
    const wire = conversationAgentResponseAgentResponseEventRequest.jsonOrThrow(value);
    const roundTripped = conversationAgentResponseAgentResponseEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit attachments', () => {
    const value = {
      agentResponse: 'test-value',
      eventId: 1,
      responseId: 'test-value',
      inResponseToIds: ['test-value'],
      responseType: 'text',
    } as never;
    const wire = conversationAgentResponseAgentResponseEventRequest.jsonOrThrow(value);
    const roundTripped = conversationAgentResponseAgentResponseEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentResponse', () => {
    const value = {
      agentResponse: 42,
      eventId: 1,
      responseId: 'test-value',
      inResponseToIds: ['test-value'],
      responseType: 'text',
      attachments: [{ url: 'test-value', name: 'test-value', mimeType: 'test-value' }],
    } as unknown;
    expect(() => conversationAgentResponseAgentResponseEventRequest.jsonOrThrow(value)).toThrow();
  });
});
