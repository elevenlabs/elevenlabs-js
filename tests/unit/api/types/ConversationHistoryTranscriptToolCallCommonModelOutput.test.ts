import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTranscriptToolCallCommonModelOutput,
  conversationHistoryTranscriptToolCallCommonModelOutputRequest,
  conversationHistoryTranscriptToolCallCommonModelOutputResponse,
} from '../../../../src/api/types/ConversationHistoryTranscriptToolCallCommonModelOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTranscriptToolCallCommonModelOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'system',
      requestId: 'test-value',
      toolName: 'test-value',
      toolId: 'test-value',
      paramsAsJson: 'test-value',
      toolHasBeenCalled: true,
      toolDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
        type: 'webhook',
      },
    } as never;
    const wire = conversationHistoryTranscriptToolCallCommonModelOutputRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptToolCallCommonModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      requestId: 'test-value',
      toolName: 'test-value',
      toolId: 'test-value',
      paramsAsJson: 'test-value',
      toolHasBeenCalled: true,
      toolDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
        type: 'webhook',
      },
    } as never;
    const wire = conversationHistoryTranscriptToolCallCommonModelOutputRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptToolCallCommonModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolId', () => {
    const value = {
      type: 'system',
      requestId: 'test-value',
      toolName: 'test-value',
      paramsAsJson: 'test-value',
      toolHasBeenCalled: true,
      toolDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
        type: 'webhook',
      },
    } as never;
    const wire = conversationHistoryTranscriptToolCallCommonModelOutputRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptToolCallCommonModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolDetails', () => {
    const value = {
      type: 'system',
      requestId: 'test-value',
      toolName: 'test-value',
      toolId: 'test-value',
      paramsAsJson: 'test-value',
      toolHasBeenCalled: true,
    } as never;
    const wire = conversationHistoryTranscriptToolCallCommonModelOutputRequest.jsonOrThrow(value);
    const roundTripped =
      conversationHistoryTranscriptToolCallCommonModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string requestId', () => {
    const value = {
      type: 'system',
      requestId: 42,
      toolName: 'test-value',
      toolId: 'test-value',
      paramsAsJson: 'test-value',
      toolHasBeenCalled: true,
      toolDetails: {
        method: 'test-value',
        url: 'test-value',
        headers: { key: 'test-value' },
        pathParams: { key: 'test-value' },
        queryParams: { key: 'test-value' },
        body: 'test-value',
        type: 'webhook',
      },
    } as unknown;
    expect(() =>
      conversationHistoryTranscriptToolCallCommonModelOutputRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
