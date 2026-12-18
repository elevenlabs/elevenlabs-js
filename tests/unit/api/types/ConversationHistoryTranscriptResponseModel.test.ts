import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryTranscriptResponseModel,
  conversationHistoryTranscriptResponseModelRequest,
  conversationHistoryTranscriptResponseModelResponse,
} from '../../../../src/api/types/ConversationHistoryTranscriptResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryTranscriptResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentMetadata', () => {
    const value = {
      role: 'user',
      message: 'test-value',
      multivoiceMessage: {
        parts: [{ text: 'test-value', voiceLabel: 'test-value', timeInCallSecs: 1 }],
      },
      toolCalls: [
        {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit message', () => {
    const value = {
      role: 'user',
      agentMetadata: {
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        versionId: 'test-value',
      },
      multivoiceMessage: {
        parts: [{ text: 'test-value', voiceLabel: 'test-value', timeInCallSecs: 1 }],
      },
      toolCalls: [
        {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit multivoiceMessage', () => {
    const value = {
      role: 'user',
      agentMetadata: {
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
        versionId: 'test-value',
      },
      message: 'test-value',
      toolCalls: [
        {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCalls', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolResults', () => {
    const value = {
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
        },
      ],
      feedback: { score: 'like', timeInCallSecs: 1 },
      llmOverride: 'test-value',
      producingLlm: 'test-value',
      timeInCallSecs: 1,
      conversationTurnMetrics: {
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit feedback', () => {
    const value = {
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
      llmOverride: 'test-value',
      producingLlm: 'test-value',
      timeInCallSecs: 1,
      conversationTurnMetrics: {
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llmOverride', () => {
    const value = {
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
      producingLlm: 'test-value',
      timeInCallSecs: 1,
      conversationTurnMetrics: {
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit producingLlm', () => {
    const value = {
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
      timeInCallSecs: 1,
      conversationTurnMetrics: {
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationTurnMetrics', () => {
    const value = {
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
      ragRetrievalInfo: {
        chunks: [{ documentId: 'test-value', chunkId: 'test-value', vectorDistance: 1 }],
        embeddingModel: 'e5_mistral_7b_instruct',
        retrievalQuery: 'test-value',
        ragLatencySecs: 1,
        usedChunkIds: ['test-value'],
      },
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ragRetrievalInfo', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
        convaiAsrProvider: 'test-value',
        convaiTtsModel: 'test-value',
        convaiTtsCascade: 'test-value',
        voiceId: 'test-value',
        language: 'test-value',
      },
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llmUsage', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit interrupted', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit ignoredAsBackchannel', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
      interrupted: true,
      platformEvent: 'user_turn_timeout',
      originalMessage: 'test-value',
      reasoning: [{ summary: 'test-value', providerRedact: true }],
      sourceMedium: 'audio',
      sourceEventId: 1,
      usedStaticKbDocumentIds: ['test-value'],
      userIdentifier: 'test-value',
      id: 'test-value',
      createdAtUnixMs: 1,
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platformEvent', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
      interrupted: true,
      ignoredAsBackchannel: true,
      originalMessage: 'test-value',
      reasoning: [{ summary: 'test-value', providerRedact: true }],
      sourceMedium: 'audio',
      sourceEventId: 1,
      usedStaticKbDocumentIds: ['test-value'],
      userIdentifier: 'test-value',
      id: 'test-value',
      createdAtUnixMs: 1,
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit originalMessage', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
      interrupted: true,
      ignoredAsBackchannel: true,
      platformEvent: 'user_turn_timeout',
      reasoning: [{ summary: 'test-value', providerRedact: true }],
      sourceMedium: 'audio',
      sourceEventId: 1,
      usedStaticKbDocumentIds: ['test-value'],
      userIdentifier: 'test-value',
      id: 'test-value',
      createdAtUnixMs: 1,
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reasoning', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
      interrupted: true,
      ignoredAsBackchannel: true,
      platformEvent: 'user_turn_timeout',
      originalMessage: 'test-value',
      sourceMedium: 'audio',
      sourceEventId: 1,
      usedStaticKbDocumentIds: ['test-value'],
      userIdentifier: 'test-value',
      id: 'test-value',
      createdAtUnixMs: 1,
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceMedium', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
      interrupted: true,
      ignoredAsBackchannel: true,
      platformEvent: 'user_turn_timeout',
      originalMessage: 'test-value',
      reasoning: [{ summary: 'test-value', providerRedact: true }],
      sourceEventId: 1,
      usedStaticKbDocumentIds: ['test-value'],
      userIdentifier: 'test-value',
      id: 'test-value',
      createdAtUnixMs: 1,
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceEventId', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
      interrupted: true,
      ignoredAsBackchannel: true,
      platformEvent: 'user_turn_timeout',
      originalMessage: 'test-value',
      reasoning: [{ summary: 'test-value', providerRedact: true }],
      sourceMedium: 'audio',
      usedStaticKbDocumentIds: ['test-value'],
      userIdentifier: 'test-value',
      id: 'test-value',
      createdAtUnixMs: 1,
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit usedStaticKbDocumentIds', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
      interrupted: true,
      ignoredAsBackchannel: true,
      platformEvent: 'user_turn_timeout',
      originalMessage: 'test-value',
      reasoning: [{ summary: 'test-value', providerRedact: true }],
      sourceMedium: 'audio',
      sourceEventId: 1,
      userIdentifier: 'test-value',
      id: 'test-value',
      createdAtUnixMs: 1,
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit userIdentifier', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
      interrupted: true,
      ignoredAsBackchannel: true,
      platformEvent: 'user_turn_timeout',
      originalMessage: 'test-value',
      reasoning: [{ summary: 'test-value', providerRedact: true }],
      sourceMedium: 'audio',
      sourceEventId: 1,
      usedStaticKbDocumentIds: ['test-value'],
      id: 'test-value',
      createdAtUnixMs: 1,
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
      interrupted: true,
      ignoredAsBackchannel: true,
      platformEvent: 'user_turn_timeout',
      originalMessage: 'test-value',
      reasoning: [{ summary: 'test-value', providerRedact: true }],
      sourceMedium: 'audio',
      sourceEventId: 1,
      usedStaticKbDocumentIds: ['test-value'],
      userIdentifier: 'test-value',
      createdAtUnixMs: 1,
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdAtUnixMs', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit triggeredGuardrails', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fileInput', () => {
    const value = {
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
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as never;
    const wire = conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryTranscriptResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric timeInCallSecs', () => {
    const value = {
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
      timeInCallSecs: 'not-a-number',
      conversationTurnMetrics: {
        metrics: { key: { elapsedTime: 1 } },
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
      llmUsage: { modelUsage: { key: {} } },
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
      triggeredGuardrails: [
        {
          guardrailType: 'custom',
          guardrailName: 'test-value',
          executionMode: 'streaming',
          guardrailDetails: { rationale: 'test-value', type: 'llm' },
        },
      ],
      fileInput: {
        fileId: 'test-value',
        originalFilename: 'test-value',
        mimeType: 'test-value',
        fileUrl: 'test-value',
      },
      fileInputs: [
        {
          fileId: 'test-value',
          originalFilename: 'test-value',
          mimeType: 'test-value',
          fileUrl: 'test-value',
        },
      ],
      contextualUpdateInfo: { contextId: 'test-value', isSuperseded: true },
      reasoned: true,
    } as unknown;
    expect(() => conversationHistoryTranscriptResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
