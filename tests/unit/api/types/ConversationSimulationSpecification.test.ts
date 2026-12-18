import { describe, it, expect } from '@jest/globals';
import {
  conversationSimulationSpecification,
  conversationSimulationSpecificationRequest,
  conversationSimulationSpecificationResponse,
} from '../../../../src/api/types/ConversationSimulationSpecification';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationSimulationSpecification', () => {
  it('round-trips fully populated', () => {
    const value = {
      simulatedUserConfig: {
        firstMessage: 'test-value',
        language: 'test-value',
        hinglishMode: true,
        dynamicVariables: {},
        disableFirstMessageInterruptions: true,
        maxConversationDurationMessage: 'test-value',
        textBehaviorOverrides: { key: {} },
        subagentConfig: {},
        prompt: {
          prompt: 'test-value',
          thinkingBudget: 1,
          enableReasoningSummary: true,
          temperature: 1,
          maxTokens: 1,
          toolIds: ['test-value'],
          toolIdsStrict: true,
          enableParallelToolCalls: true,
          mcpServerIds: ['test-value'],
          nativeMcpServerIds: ['test-value'],
          ignoreDefaultPersonality: true,
          timezone: 'test-value',
          cascadeTimeoutSeconds: 2,
        },
      },
      toolMockConfig: { key: { defaultReturnValue: 'test-value', defaultIsError: true } },
      partialConversationHistory: [
        {
          role: 'user',
          agentMetadata: {
            agentId: 'test-value',
            branchId: 'test-value',
            workflowNodeId: 'test-value',
            versionId: 'test-value',
          },
          message: 'test-value',
          multivoiceMessage: {
            parts: [{ text: 'test-value', voiceLabel: 'test-value', timeInCallSecs: 1 }],
          },
          toolCalls: [
            {
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              paramsAsJson: 'test-value',
              toolHasBeenCalled: true,
            },
          ],
          toolResults: [
            {
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              resultValue: 'test-value',
              isError: true,
              isBlocked: true,
              toolHasBeenCalled: true,
              toolLatencySecs: 1,
              errorType: 'test-value',
              rawErrorMessage: 'test-value',
            },
          ],
          feedback: { score: 'like', timeInCallSecs: 1 },
          llmOverride: 'test-value',
          producingLlm: 'test-value',
          timeInCallSecs: 1,
          conversationTurnMetrics: {
            convaiAsrProvider: 'test-value',
            convaiTtsModel: 'test-value',
            convaiTtsCascade: 'test-value',
            voiceId: 'test-value',
            language: 'test-value',
          },
          ragRetrievalInfo: {
            chunks: [{ documentId: 'test-value', chunkId: 'test-value', vectorDistance: 1 }],
            embeddingModel: 'e5_mistral_7b_instruct',
            retrievalQuery: 'test-value',
            ragLatencySecs: 1,
            usedChunkIds: ['test-value'],
          },
          llmUsage: {},
          interrupted: true,
          ignoredAsBackchannel: true,
          platformEvent: 'user_turn_timeout',
          originalMessage: 'test-value',
          reasoning: [{ summary: 'test-value', providerRedact: true }],
          sourceMedium: 'audio',
          sourceEventId: 1,
          usedStaticKbDocumentIds: ['test-value'],
          userIdentifier: 'test-value',
          id: 'test-value',
          createdAtUnixMs: 1,
          triggeredGuardrails: [{ guardrailType: 'custom', guardrailName: 'test-value' }],
        },
      ],
      dynamicVariables: { key: {} },
    } as never;
    const wire = conversationSimulationSpecificationRequest.jsonOrThrow(value);
    const roundTripped = conversationSimulationSpecificationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolMockConfig', () => {
    const value = {
      simulatedUserConfig: {
        firstMessage: 'test-value',
        language: 'test-value',
        hinglishMode: true,
        dynamicVariables: {},
        disableFirstMessageInterruptions: true,
        maxConversationDurationMessage: 'test-value',
        textBehaviorOverrides: { key: {} },
        subagentConfig: {},
        prompt: {
          prompt: 'test-value',
          thinkingBudget: 1,
          enableReasoningSummary: true,
          temperature: 1,
          maxTokens: 1,
          toolIds: ['test-value'],
          toolIdsStrict: true,
          enableParallelToolCalls: true,
          mcpServerIds: ['test-value'],
          nativeMcpServerIds: ['test-value'],
          ignoreDefaultPersonality: true,
          timezone: 'test-value',
          cascadeTimeoutSeconds: 2,
        },
      },
      partialConversationHistory: [
        {
          role: 'user',
          agentMetadata: {
            agentId: 'test-value',
            branchId: 'test-value',
            workflowNodeId: 'test-value',
            versionId: 'test-value',
          },
          message: 'test-value',
          multivoiceMessage: {
            parts: [{ text: 'test-value', voiceLabel: 'test-value', timeInCallSecs: 1 }],
          },
          toolCalls: [
            {
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              paramsAsJson: 'test-value',
              toolHasBeenCalled: true,
            },
          ],
          toolResults: [
            {
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              resultValue: 'test-value',
              isError: true,
              isBlocked: true,
              toolHasBeenCalled: true,
              toolLatencySecs: 1,
              errorType: 'test-value',
              rawErrorMessage: 'test-value',
            },
          ],
          feedback: { score: 'like', timeInCallSecs: 1 },
          llmOverride: 'test-value',
          producingLlm: 'test-value',
          timeInCallSecs: 1,
          conversationTurnMetrics: {
            convaiAsrProvider: 'test-value',
            convaiTtsModel: 'test-value',
            convaiTtsCascade: 'test-value',
            voiceId: 'test-value',
            language: 'test-value',
          },
          ragRetrievalInfo: {
            chunks: [{ documentId: 'test-value', chunkId: 'test-value', vectorDistance: 1 }],
            embeddingModel: 'e5_mistral_7b_instruct',
            retrievalQuery: 'test-value',
            ragLatencySecs: 1,
            usedChunkIds: ['test-value'],
          },
          llmUsage: {},
          interrupted: true,
          ignoredAsBackchannel: true,
          platformEvent: 'user_turn_timeout',
          originalMessage: 'test-value',
          reasoning: [{ summary: 'test-value', providerRedact: true }],
          sourceMedium: 'audio',
          sourceEventId: 1,
          usedStaticKbDocumentIds: ['test-value'],
          userIdentifier: 'test-value',
          id: 'test-value',
          createdAtUnixMs: 1,
          triggeredGuardrails: [{ guardrailType: 'custom', guardrailName: 'test-value' }],
        },
      ],
      dynamicVariables: { key: {} },
    } as never;
    const wire = conversationSimulationSpecificationRequest.jsonOrThrow(value);
    const roundTripped = conversationSimulationSpecificationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit partialConversationHistory', () => {
    const value = {
      simulatedUserConfig: {
        firstMessage: 'test-value',
        language: 'test-value',
        hinglishMode: true,
        dynamicVariables: {},
        disableFirstMessageInterruptions: true,
        maxConversationDurationMessage: 'test-value',
        textBehaviorOverrides: { key: {} },
        subagentConfig: {},
        prompt: {
          prompt: 'test-value',
          thinkingBudget: 1,
          enableReasoningSummary: true,
          temperature: 1,
          maxTokens: 1,
          toolIds: ['test-value'],
          toolIdsStrict: true,
          enableParallelToolCalls: true,
          mcpServerIds: ['test-value'],
          nativeMcpServerIds: ['test-value'],
          ignoreDefaultPersonality: true,
          timezone: 'test-value',
          cascadeTimeoutSeconds: 2,
        },
      },
      toolMockConfig: { key: { defaultReturnValue: 'test-value', defaultIsError: true } },
      dynamicVariables: { key: {} },
    } as never;
    const wire = conversationSimulationSpecificationRequest.jsonOrThrow(value);
    const roundTripped = conversationSimulationSpecificationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dynamicVariables', () => {
    const value = {
      simulatedUserConfig: {
        firstMessage: 'test-value',
        language: 'test-value',
        hinglishMode: true,
        dynamicVariables: {},
        disableFirstMessageInterruptions: true,
        maxConversationDurationMessage: 'test-value',
        textBehaviorOverrides: { key: {} },
        subagentConfig: {},
        prompt: {
          prompt: 'test-value',
          thinkingBudget: 1,
          enableReasoningSummary: true,
          temperature: 1,
          maxTokens: 1,
          toolIds: ['test-value'],
          toolIdsStrict: true,
          enableParallelToolCalls: true,
          mcpServerIds: ['test-value'],
          nativeMcpServerIds: ['test-value'],
          ignoreDefaultPersonality: true,
          timezone: 'test-value',
          cascadeTimeoutSeconds: 2,
        },
      },
      toolMockConfig: { key: { defaultReturnValue: 'test-value', defaultIsError: true } },
      partialConversationHistory: [
        {
          role: 'user',
          agentMetadata: {
            agentId: 'test-value',
            branchId: 'test-value',
            workflowNodeId: 'test-value',
            versionId: 'test-value',
          },
          message: 'test-value',
          multivoiceMessage: {
            parts: [{ text: 'test-value', voiceLabel: 'test-value', timeInCallSecs: 1 }],
          },
          toolCalls: [
            {
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              paramsAsJson: 'test-value',
              toolHasBeenCalled: true,
            },
          ],
          toolResults: [
            {
              requestId: 'test-value',
              toolName: 'test-value',
              toolId: 'test-value',
              resultValue: 'test-value',
              isError: true,
              isBlocked: true,
              toolHasBeenCalled: true,
              toolLatencySecs: 1,
              errorType: 'test-value',
              rawErrorMessage: 'test-value',
            },
          ],
          feedback: { score: 'like', timeInCallSecs: 1 },
          llmOverride: 'test-value',
          producingLlm: 'test-value',
          timeInCallSecs: 1,
          conversationTurnMetrics: {
            convaiAsrProvider: 'test-value',
            convaiTtsModel: 'test-value',
            convaiTtsCascade: 'test-value',
            voiceId: 'test-value',
            language: 'test-value',
          },
          ragRetrievalInfo: {
            chunks: [{ documentId: 'test-value', chunkId: 'test-value', vectorDistance: 1 }],
            embeddingModel: 'e5_mistral_7b_instruct',
            retrievalQuery: 'test-value',
            ragLatencySecs: 1,
            usedChunkIds: ['test-value'],
          },
          llmUsage: {},
          interrupted: true,
          ignoredAsBackchannel: true,
          platformEvent: 'user_turn_timeout',
          originalMessage: 'test-value',
          reasoning: [{ summary: 'test-value', providerRedact: true }],
          sourceMedium: 'audio',
          sourceEventId: 1,
          usedStaticKbDocumentIds: ['test-value'],
          userIdentifier: 'test-value',
          id: 'test-value',
          createdAtUnixMs: 1,
          triggeredGuardrails: [{ guardrailType: 'custom', guardrailName: 'test-value' }],
        },
      ],
    } as never;
    const wire = conversationSimulationSpecificationRequest.jsonOrThrow(value);
    const roundTripped = conversationSimulationSpecificationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
