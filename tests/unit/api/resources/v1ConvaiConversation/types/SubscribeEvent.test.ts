import { describe, it, expect } from '@jest/globals';
import {
  subscribeEvent,
  subscribeEventRequest,
  subscribeEventResponse,
} from '../../../../../../src/api/resources/v1ConvaiConversation/types/SubscribeEvent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubscribeEvent', () => {
  it('accepts branch: ConversationInitiationMetadata', () => {
    const value = {
      conversationInitiationMetadataEvent: {
        conversationId: 'test-value',
        agentOutputAudioFormat: 'pcm_8000',
        userInputAudioFormat: 'pcm_8000',
      },
      type: 'conversation_initiation_metadata',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentResponseComplete', () => {
    const value = {
      agentResponseCompleteEvent: { eventId: 1 },
      type: 'agent_response_complete',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ContextUsage', () => {
    const value = {
      contextUsageEvent: {
        eventId: 1,
        model: 'test-value',
        contextTokens: 1,
        contextLimitTokens: 1,
      },
      type: 'context_usage',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentSpeaker', () => {
    const value = {
      agentSpeakerEvent: { voiceId: 'test-value', eventId: 1 },
      type: 'agent_speaker',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: McpToolCall', () => {
    const value = {
      mcpToolCall: {
        serviceId: 'test-value',
        toolCallId: 'test-value',
        toolName: 'test-value',
        toolDescription: 'test-value',
        parameters: { key: {} },
        timestamp: 'test-value',
        state: 'loading',
      },
      type: 'mcp_tool_call',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ClientError', () => {
    const value = {
      errorEvent: { code: 1, errorName: 'test-value', message: 'test-value' },
      type: 'client_error',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: GuardrailTriggered', () => {
    const value = {
      guardrailTriggeredEvent: { guardrailName: 'test-value' },
      type: 'guardrail_triggered',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ConversationUserTranscript', () => {
    const value = {
      userTranscriptionEvent: { userTranscript: 'test-value', eventId: 1 },
      type: 'user_transcript',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ConversationAgentResponse', () => {
    const value = {
      agentResponseEvent: {
        agentResponse: 'test-value',
        eventId: 1,
        responseId: 'test-value',
        inResponseToIds: ['test-value'],
      },
      type: 'agent_response',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: QueueStatus', () => {
    const value = { queueStatusEvent: { status: 'waiting' }, type: 'queue_status' } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentResponseCorrection', () => {
    const value = {
      agentResponseCorrectionEvent: {
        originalAgentResponse: 'test-value',
        correctedAgentResponse: 'test-value',
        eventId: 1,
        responseId: 'test-value',
      },
      type: 'agent_response_correction',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentResponseMetadata', () => {
    const value = {
      agentResponseMetadataEvent: { metadata: { key: {} }, eventId: 1 },
      type: 'agent_response_metadata',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AudioResponse', () => {
    const value = {
      audioEvent: { audioBase64: 'test-value', eventId: 1, isFinal: true },
      type: 'audio',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: Interruption', () => {
    const value = { interruptionEvent: { eventId: 1 }, type: 'interruption' } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: VadScore', () => {
    const value = { vadScoreEvent: { vadScore: 1 }, type: 'vad_score' } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentChatResponsePart', () => {
    const value = {
      textResponsePart: { text: 'test-value', type: 'start', eventId: 1, responseId: 'test-value' },
      type: 'agent_chat_response_part',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ClientToolCall', () => {
    const value = {
      clientToolCall: {
        toolName: 'test-value',
        toolCallId: 'test-value',
        parameters: { key: {} },
        eventId: 1,
        expectsResponse: true,
      },
      type: 'client_tool_call',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentToolResponse', () => {
    const value = {
      agentToolResponse: {
        toolName: 'test-value',
        toolCallId: 'test-value',
        toolType: 'test-value',
        isError: true,
        isBlocked: true,
        eventId: 1,
        isCalled: true,
      },
      type: 'agent_tool_response',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentToolResponseFullPayload', () => {
    const value = {
      agentToolResponseFullPayload: {
        toolName: 'test-value',
        toolCallId: 'test-value',
        toolType: 'test-value',
        isError: true,
        isBlocked: true,
        eventId: 1,
        isCalled: true,
        fullToolResult: 'test-value',
        truncated: true,
      },
      type: 'agent_tool_response_full_payload',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: AgentToolRequest', () => {
    const value = {
      agentToolRequest: {
        toolName: 'test-value',
        toolCallId: 'test-value',
        toolType: 'test-value',
        eventId: 1,
        expectsResponse: true,
        disableInterruptions: true,
        responseTimeoutSecs: 1,
        executionMode: 'test-value',
      },
      type: 'agent_tool_request',
    } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: ConversationPing', () => {
    const value = { pingEvent: { eventId: 1, pingMs: 1 }, type: 'ping' } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: McpConnectionStatus', () => {
    const value = { mcpConnectionStatus: {}, type: 'mcp_connection_status' } as never;
    expect(() =>
      subscribeEventResponse.parseOrThrow(subscribeEventRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
