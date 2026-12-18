import { describe, it, expect } from '@jest/globals';
import {
  bodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost,
  simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostRequest,
  simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostResponse,
} from '../../../../src/api/types/BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodySimulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      simulationSpecification: {
        simulatedUserConfig: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          dynamicVariables: {},
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
        toolMockConfig: { key: { defaultReturnValue: 'test-value', defaultIsError: true } },
        partialConversationHistory: [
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
        dynamicVariables: { key: {} },
      },
      extraEvaluationCriteria: [
        {
          id: 'test-value',
          name: 'test-value',
          type: 'prompt',
          conversationGoalPrompt: 'test-value',
          useKnowledgeBase: true,
          scope: 'conversation',
          llm: 'gpt-4o-mini',
          scoringMode: 'binary',
          maxScore: 1,
          scoreInstructions: 'test-value',
        },
      ],
      newTurnsLimit: 100,
    } as never;
    const wire =
      simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit extraEvaluationCriteria', () => {
    const value = {
      simulationSpecification: {
        simulatedUserConfig: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          dynamicVariables: {},
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
        toolMockConfig: { key: { defaultReturnValue: 'test-value', defaultIsError: true } },
        partialConversationHistory: [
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
        dynamicVariables: { key: {} },
      },
      newTurnsLimit: 100,
    } as never;
    const wire =
      simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit newTurnsLimit', () => {
    const value = {
      simulationSpecification: {
        simulatedUserConfig: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          dynamicVariables: {},
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
        toolMockConfig: { key: { defaultReturnValue: 'test-value', defaultIsError: true } },
        partialConversationHistory: [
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
        dynamicVariables: { key: {} },
      },
      extraEvaluationCriteria: [
        {
          id: 'test-value',
          name: 'test-value',
          type: 'prompt',
          conversationGoalPrompt: 'test-value',
          useKnowledgeBase: true,
          scope: 'conversation',
          llm: 'gpt-4o-mini',
          scoringMode: 'binary',
          maxScore: 1,
          scoreInstructions: 'test-value',
        },
      ],
    } as never;
    const wire =
      simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      simulatesAConversationStreamV1ConvaiAgentsAgentIdSimulateConversationStreamPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
