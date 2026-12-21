import { describe, it, expect } from '@jest/globals';
import {
  agentSimulatedChatTestResponseModel,
  agentSimulatedChatTestResponseModelRequest,
  agentSimulatedChatTestResponseModelResponse,
} from '../../../../src/api/types/AgentSimulatedChatTestResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentSimulatedChatTestResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      simulatedConversation: [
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
        },
      ],
      analysis: {
        evaluationCriteriaResults: {
          key: {
            criteriaId: 'test-value',
            name: 'test-value',
            result: 'success',
            rationale: 'test-value',
            score: 1,
            maxScore: 1,
          },
        },
        dataCollectionResults: {
          key: {
            dataCollectionId: 'test-value',
            name: 'test-value',
            value: {},
            rationale: 'test-value',
          },
        },
        evaluationCriteriaResultsList: [
          {
            criteriaId: 'test-value',
            name: 'test-value',
            result: 'success',
            rationale: 'test-value',
            score: 1,
            maxScore: 1,
          },
        ],
        dataCollectionResultsList: [
          {
            dataCollectionId: 'test-value',
            name: 'test-value',
            value: {},
            rationale: 'test-value',
          },
        ],
        callSuccessful: 'success',
        callSuccessScore: 1,
        transcriptSummary: 'test-value',
        callSummaryTitle: 'test-value',
        scoped: [
          {
            scope: 'conversation',
            sourceAgentId: 'test-value',
            sourceBranchId: 'test-value',
            successful: 'success',
            successScore: 1,
          },
        ],
      },
    } as never;
    const wire = agentSimulatedChatTestResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentSimulatedChatTestResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
