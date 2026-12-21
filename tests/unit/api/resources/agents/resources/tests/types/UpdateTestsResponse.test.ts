import { describe, it, expect } from '@jest/globals';
import {
  updateTestsResponse,
  updateTestsResponseRequest,
  updateTestsResponseResponse,
} from '../../../../../../../../src/api/resources/agents/resources/tests/types/UpdateTestsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UpdateTestsResponse', () => {
  it('accepts branch: GetResponseUnitTestResponseModel', () => {
    const value = {
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
      },
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      successCondition: 'test-value',
      successExamples: [{ response: 'test-value', type: 'success' }],
      failureExamples: [{ response: 'test-value', type: 'failure' }],
      id: 'test-value',
      name: 'test-value',
      type: 'llm',
    } as never;
    expect(() =>
      updateTestsResponseResponse.parseOrThrow(updateTestsResponseRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: GetToolCallUnitTestResponseModel', () => {
    const value = {
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
      },
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      toolCallParameters: { verifyAbsence: true },
      checkAnyToolMatches: true,
      id: 'test-value',
      name: 'test-value',
      type: 'tool',
    } as never;
    expect(() =>
      updateTestsResponseResponse.parseOrThrow(updateTestsResponseRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: GetSimulationTestResponseModel', () => {
    const value = {
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
      },
      fromConversationMetadata: {
        conversationId: 'test-value',
        agentId: 'test-value',
        branchId: 'test-value',
        workflowNodeId: 'test-value',
      },
      dynamicVariables: { key: {} },
      chatHistory: [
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
      conversationInitiationSource: 'unknown',
      environment: 'test-value',
      successCondition: 'test-value',
      successConditions: ['test-value'],
      simulationScenario: 'test-value',
      simulationMaxTurns: 1,
      simulationEnvironment: 'test-value',
      toolMockConfig: { mockedToolIds: ['test-value'] },
      toolMockOverrides: { key: [{ mockResult: 'test-value', isError: true }] },
      evaluationModel: 'gpt-4o-mini',
      simulatedUserModel: 'gpt-4o-mini',
      id: 'test-value',
      name: 'test-value',
      type: 'simulation',
    } as never;
    expect(() =>
      updateTestsResponseResponse.parseOrThrow(updateTestsResponseRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
