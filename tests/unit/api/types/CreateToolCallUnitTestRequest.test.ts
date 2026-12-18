import { describe, it, expect } from '@jest/globals';
import {
  createToolCallUnitTestRequest,
  createToolCallUnitTestRequestRequest,
  createToolCallUnitTestRequestResponse,
} from '../../../../src/api/types/CreateToolCallUnitTestRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateToolCallUnitTestRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
          {
            role: 'user',
            message: 'test-value',
            llmOverride: 'test-value',
            producingLlm: 'test-value',
            timeInCallSecs: 1,
            interrupted: true,
            ignoredAsBackchannel: true,
            originalMessage: 'test-value',
            sourceEventId: 1,
            usedStaticKbDocumentIds: ['test-value'],
            userIdentifier: 'test-value',
            id: 'test-value',
            createdAtUnixMs: 1,
          },
        ],
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      toolCallParameters: {
        parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
        referencedTool: { id: 'test-value', type: 'system' },
        verifyAbsence: true,
        workflowNodeTransition: { agentId: 'test-value', targetNodeId: 'test-value' },
        guardrailTrigger: {},
      },
      checkAnyToolMatches: true,
      name: 'test-value',
      parentFolderId: 'test-value',
    } as never;
    const wire = createToolCallUnitTestRequestRequest.jsonOrThrow(value);
    const roundTripped = createToolCallUnitTestRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fromConversationMetadata', () => {
    const value = {
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      toolCallParameters: {
        parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
        referencedTool: { id: 'test-value', type: 'system' },
        verifyAbsence: true,
        workflowNodeTransition: { agentId: 'test-value', targetNodeId: 'test-value' },
        guardrailTrigger: {},
      },
      checkAnyToolMatches: true,
      name: 'test-value',
      parentFolderId: 'test-value',
    } as never;
    const wire = createToolCallUnitTestRequestRequest.jsonOrThrow(value);
    const roundTripped = createToolCallUnitTestRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dynamicVariables', () => {
    const value = {
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
          {
            role: 'user',
            message: 'test-value',
            llmOverride: 'test-value',
            producingLlm: 'test-value',
            timeInCallSecs: 1,
            interrupted: true,
            ignoredAsBackchannel: true,
            originalMessage: 'test-value',
            sourceEventId: 1,
            usedStaticKbDocumentIds: ['test-value'],
            userIdentifier: 'test-value',
            id: 'test-value',
            createdAtUnixMs: 1,
          },
        ],
      },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      toolCallParameters: {
        parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
        referencedTool: { id: 'test-value', type: 'system' },
        verifyAbsence: true,
        workflowNodeTransition: { agentId: 'test-value', targetNodeId: 'test-value' },
        guardrailTrigger: {},
      },
      checkAnyToolMatches: true,
      name: 'test-value',
      parentFolderId: 'test-value',
    } as never;
    const wire = createToolCallUnitTestRequestRequest.jsonOrThrow(value);
    const roundTripped = createToolCallUnitTestRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit chatHistory', () => {
    const value = {
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
          {
            role: 'user',
            message: 'test-value',
            llmOverride: 'test-value',
            producingLlm: 'test-value',
            timeInCallSecs: 1,
            interrupted: true,
            ignoredAsBackchannel: true,
            originalMessage: 'test-value',
            sourceEventId: 1,
            usedStaticKbDocumentIds: ['test-value'],
            userIdentifier: 'test-value',
            id: 'test-value',
            createdAtUnixMs: 1,
          },
        ],
      },
      dynamicVariables: { key: {} },
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      toolCallParameters: {
        parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
        referencedTool: { id: 'test-value', type: 'system' },
        verifyAbsence: true,
        workflowNodeTransition: { agentId: 'test-value', targetNodeId: 'test-value' },
        guardrailTrigger: {},
      },
      checkAnyToolMatches: true,
      name: 'test-value',
      parentFolderId: 'test-value',
    } as never;
    const wire = createToolCallUnitTestRequestRequest.jsonOrThrow(value);
    const roundTripped = createToolCallUnitTestRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationInitiationSource', () => {
    const value = {
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
          {
            role: 'user',
            message: 'test-value',
            llmOverride: 'test-value',
            producingLlm: 'test-value',
            timeInCallSecs: 1,
            interrupted: true,
            ignoredAsBackchannel: true,
            originalMessage: 'test-value',
            sourceEventId: 1,
            usedStaticKbDocumentIds: ['test-value'],
            userIdentifier: 'test-value',
            id: 'test-value',
            createdAtUnixMs: 1,
          },
        ],
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      environment: 'test-value',
      toolCallParameters: {
        parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
        referencedTool: { id: 'test-value', type: 'system' },
        verifyAbsence: true,
        workflowNodeTransition: { agentId: 'test-value', targetNodeId: 'test-value' },
        guardrailTrigger: {},
      },
      checkAnyToolMatches: true,
      name: 'test-value',
      parentFolderId: 'test-value',
    } as never;
    const wire = createToolCallUnitTestRequestRequest.jsonOrThrow(value);
    const roundTripped = createToolCallUnitTestRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit environment', () => {
    const value = {
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
          {
            role: 'user',
            message: 'test-value',
            llmOverride: 'test-value',
            producingLlm: 'test-value',
            timeInCallSecs: 1,
            interrupted: true,
            ignoredAsBackchannel: true,
            originalMessage: 'test-value',
            sourceEventId: 1,
            usedStaticKbDocumentIds: ['test-value'],
            userIdentifier: 'test-value',
            id: 'test-value',
            createdAtUnixMs: 1,
          },
        ],
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      toolCallParameters: {
        parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
        referencedTool: { id: 'test-value', type: 'system' },
        verifyAbsence: true,
        workflowNodeTransition: { agentId: 'test-value', targetNodeId: 'test-value' },
        guardrailTrigger: {},
      },
      checkAnyToolMatches: true,
      name: 'test-value',
      parentFolderId: 'test-value',
    } as never;
    const wire = createToolCallUnitTestRequestRequest.jsonOrThrow(value);
    const roundTripped = createToolCallUnitTestRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallParameters', () => {
    const value = {
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
          {
            role: 'user',
            message: 'test-value',
            llmOverride: 'test-value',
            producingLlm: 'test-value',
            timeInCallSecs: 1,
            interrupted: true,
            ignoredAsBackchannel: true,
            originalMessage: 'test-value',
            sourceEventId: 1,
            usedStaticKbDocumentIds: ['test-value'],
            userIdentifier: 'test-value',
            id: 'test-value',
            createdAtUnixMs: 1,
          },
        ],
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      checkAnyToolMatches: true,
      name: 'test-value',
      parentFolderId: 'test-value',
    } as never;
    const wire = createToolCallUnitTestRequestRequest.jsonOrThrow(value);
    const roundTripped = createToolCallUnitTestRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit checkAnyToolMatches', () => {
    const value = {
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
          {
            role: 'user',
            message: 'test-value',
            llmOverride: 'test-value',
            producingLlm: 'test-value',
            timeInCallSecs: 1,
            interrupted: true,
            ignoredAsBackchannel: true,
            originalMessage: 'test-value',
            sourceEventId: 1,
            usedStaticKbDocumentIds: ['test-value'],
            userIdentifier: 'test-value',
            id: 'test-value',
            createdAtUnixMs: 1,
          },
        ],
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      toolCallParameters: {
        parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
        referencedTool: { id: 'test-value', type: 'system' },
        verifyAbsence: true,
        workflowNodeTransition: { agentId: 'test-value', targetNodeId: 'test-value' },
        guardrailTrigger: {},
      },
      name: 'test-value',
      parentFolderId: 'test-value',
    } as never;
    const wire = createToolCallUnitTestRequestRequest.jsonOrThrow(value);
    const roundTripped = createToolCallUnitTestRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parentFolderId', () => {
    const value = {
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
          {
            role: 'user',
            message: 'test-value',
            llmOverride: 'test-value',
            producingLlm: 'test-value',
            timeInCallSecs: 1,
            interrupted: true,
            ignoredAsBackchannel: true,
            originalMessage: 'test-value',
            sourceEventId: 1,
            usedStaticKbDocumentIds: ['test-value'],
            userIdentifier: 'test-value',
            id: 'test-value',
            createdAtUnixMs: 1,
          },
        ],
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      toolCallParameters: {
        parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
        referencedTool: { id: 'test-value', type: 'system' },
        verifyAbsence: true,
        workflowNodeTransition: { agentId: 'test-value', targetNodeId: 'test-value' },
        guardrailTrigger: {},
      },
      checkAnyToolMatches: true,
      name: 'test-value',
    } as never;
    const wire = createToolCallUnitTestRequestRequest.jsonOrThrow(value);
    const roundTripped = createToolCallUnitTestRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        originalAgentReply: [
          {
            role: 'user',
            message: 'test-value',
            llmOverride: 'test-value',
            producingLlm: 'test-value',
            timeInCallSecs: 1,
            interrupted: true,
            ignoredAsBackchannel: true,
            originalMessage: 'test-value',
            sourceEventId: 1,
            usedStaticKbDocumentIds: ['test-value'],
            userIdentifier: 'test-value',
            id: 'test-value',
            createdAtUnixMs: 1,
          },
        ],
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      toolCallParameters: {
        parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
        referencedTool: { id: 'test-value', type: 'system' },
        verifyAbsence: true,
        workflowNodeTransition: { agentId: 'test-value', targetNodeId: 'test-value' },
        guardrailTrigger: {},
      },
      checkAnyToolMatches: true,
      name: 42,
      parentFolderId: 'test-value',
    } as unknown;
    expect(() => createToolCallUnitTestRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
