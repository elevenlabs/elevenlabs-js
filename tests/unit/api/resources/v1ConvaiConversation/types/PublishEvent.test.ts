import { describe, it, expect } from '@jest/globals';
import {
  publishEvent,
  publishEventRequest,
  publishEventResponse,
} from '../../../../../../src/api/resources/v1ConvaiConversation/types/PublishEvent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PublishEvent', () => {
  it('accepts branch: UserAudioChunk', () => {
    const value = { userAudioChunk: 'test-value' } as never;
    expect(() =>
      publishEventResponse.parseOrThrow(publishEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Feedback', () => {
    const value = { type: 'feedback', eventId: 1, score: 'like' } as never;
    expect(() =>
      publishEventResponse.parseOrThrow(publishEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: UserMessage', () => {
    const value = {
      id: 'test-value',
      type: 'user_message',
      text: 'test-value',
      userIdentifier: 'test-value',
      sourceMedium: 'audio',
    } as never;
    expect(() =>
      publishEventResponse.parseOrThrow(publishEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: UserActivity', () => {
    const value = { type: 'user_activity' } as never;
    expect(() =>
      publishEventResponse.parseOrThrow(publishEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: MultimodalMessage', () => {
    const value = {
      type: 'multimodal_message',
      text: { id: 'test-value', text: 'test-value', userIdentifier: 'test-value' },
      file: { fileId: 'test-value' },
      files: [{ fileId: 'test-value' }],
    } as never;
    expect(() =>
      publishEventResponse.parseOrThrow(publishEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ConversationPong', () => {
    const value = { type: 'pong', eventId: 1 } as never;
    expect(() =>
      publishEventResponse.parseOrThrow(publishEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ClientToolResult', () => {
    const value = {
      type: 'client_tool_result',
      toolCallId: 'test-value',
      result: 'test-value',
      isError: true,
      errorType: 'user_rejected',
    } as never;
    expect(() =>
      publishEventResponse.parseOrThrow(publishEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: McpToolApprovalResult', () => {
    const value = {
      type: 'mcp_tool_approval_result',
      toolCallId: 'test-value',
      isApproved: true,
    } as never;
    expect(() =>
      publishEventResponse.parseOrThrow(publishEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ContextualUpdate', () => {
    const value = {
      type: 'contextual_update',
      text: 'test-value',
      contextId: 'test-value',
    } as never;
    expect(() =>
      publishEventResponse.parseOrThrow(publishEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ConversationInitiationClientData', () => {
    const value = {
      conversationConfigOverride: {},
      customLlmExtraBody: { key: {} },
      userId: 'test-value',
      sourceInfo: { version: 'test-value' },
      branchId: 'test-value',
      environment: 'test-value',
      startingWorkflowNodeId: 'test-value',
      procedureIds: ['test-value'],
      startProcedureIds: ['test-value'],
      dynamicVariables: { key: {} },
      type: 'conversation_initiation_client_data',
    } as never;
    expect(() =>
      publishEventResponse.parseOrThrow(publishEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
