import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTranscriptToolCallWebhookDetails,
  conversationHistoryTranscriptToolCallWebhookDetailsRequest,
  conversationHistoryTranscriptToolCallWebhookDetailsResponse,
} from '../../../../src/api/types/ConversationHistoryTranscriptToolCallWebhookDetails';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTranscriptToolCallWebhookDetails', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'webhook',
      method: 'test-value',
      url: 'test-value',
      headers: { key: 'test-value' },
      pathParams: { key: 'test-value' },
      queryParams: { key: 'test-value' },
      body: 'test-value',
    } as never;
    const wire = conversationHistoryTranscriptToolCallWebhookDetailsRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptToolCallWebhookDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      method: 'test-value',
      url: 'test-value',
      headers: { key: 'test-value' },
      pathParams: { key: 'test-value' },
      queryParams: { key: 'test-value' },
      body: 'test-value',
    } as never;
    const wire = conversationHistoryTranscriptToolCallWebhookDetailsRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptToolCallWebhookDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit headers', () => {
    const value = {
      type: 'webhook',
      method: 'test-value',
      url: 'test-value',
      pathParams: { key: 'test-value' },
      queryParams: { key: 'test-value' },
      body: 'test-value',
    } as never;
    const wire = conversationHistoryTranscriptToolCallWebhookDetailsRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptToolCallWebhookDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pathParams', () => {
    const value = {
      type: 'webhook',
      method: 'test-value',
      url: 'test-value',
      headers: { key: 'test-value' },
      queryParams: { key: 'test-value' },
      body: 'test-value',
    } as never;
    const wire = conversationHistoryTranscriptToolCallWebhookDetailsRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptToolCallWebhookDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit queryParams', () => {
    const value = {
      type: 'webhook',
      method: 'test-value',
      url: 'test-value',
      headers: { key: 'test-value' },
      pathParams: { key: 'test-value' },
      body: 'test-value',
    } as never;
    const wire = conversationHistoryTranscriptToolCallWebhookDetailsRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptToolCallWebhookDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit body', () => {
    const value = {
      type: 'webhook',
      method: 'test-value',
      url: 'test-value',
      headers: { key: 'test-value' },
      pathParams: { key: 'test-value' },
      queryParams: { key: 'test-value' },
    } as never;
    const wire = conversationHistoryTranscriptToolCallWebhookDetailsRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptToolCallWebhookDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string method', () => {
    const value = {
      type: 'webhook',
      method: 42,
      url: 'test-value',
      headers: { key: 'test-value' },
      pathParams: { key: 'test-value' },
      queryParams: { key: 'test-value' },
      body: 'test-value',
    } as unknown;
    expect(() =>
      conversationHistoryTranscriptToolCallWebhookDetailsRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
