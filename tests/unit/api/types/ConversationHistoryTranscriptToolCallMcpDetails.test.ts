import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTranscriptToolCallMcpDetails,
  conversationHistoryTranscriptToolCallMcpDetailsRequest,
  conversationHistoryTranscriptToolCallMcpDetailsResponse,
} from '../../../../src/api/types/ConversationHistoryTranscriptToolCallMcpDetails';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTranscriptToolCallMcpDetails', () => {
  it('round-trips fully populated', () => {
    const value = {
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      integrationType: 'test-value',
      parameters: { key: 'test-value' },
      approvalPolicy: 'test-value',
      requiresApproval: true,
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
    } as never;
    const wire = conversationHistoryTranscriptToolCallMcpDetailsRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptToolCallMcpDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parameters', () => {
    const value = {
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      integrationType: 'test-value',
      approvalPolicy: 'test-value',
      requiresApproval: true,
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
    } as never;
    const wire = conversationHistoryTranscriptToolCallMcpDetailsRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptToolCallMcpDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requiresApproval', () => {
    const value = {
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      integrationType: 'test-value',
      parameters: { key: 'test-value' },
      approvalPolicy: 'test-value',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
    } as never;
    const wire = conversationHistoryTranscriptToolCallMcpDetailsRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptToolCallMcpDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mcpToolName', () => {
    const value = {
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      integrationType: 'test-value',
      parameters: { key: 'test-value' },
      approvalPolicy: 'test-value',
      requiresApproval: true,
      mcpToolDescription: 'test-value',
    } as never;
    const wire = conversationHistoryTranscriptToolCallMcpDetailsRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptToolCallMcpDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mcpToolDescription', () => {
    const value = {
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      integrationType: 'test-value',
      parameters: { key: 'test-value' },
      approvalPolicy: 'test-value',
      requiresApproval: true,
      mcpToolName: 'test-value',
    } as never;
    const wire = conversationHistoryTranscriptToolCallMcpDetailsRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptToolCallMcpDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string mcpServerId', () => {
    const value = {
      mcpServerId: 42,
      mcpServerName: 'test-value',
      integrationType: 'test-value',
      parameters: { key: 'test-value' },
      approvalPolicy: 'test-value',
      requiresApproval: true,
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
    } as unknown;
    expect(() =>
      conversationHistoryTranscriptToolCallMcpDetailsRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
