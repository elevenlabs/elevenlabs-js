import { describe, it, expect } from '@jest/globals';
import {
  createTestsRequestBody,
  createTestsRequestBodyRequest,
  createTestsRequestBodyResponse,
} from '../../../../../../../../src/api/resources/agents/resources/tests/types/CreateTestsRequestBody';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateTestsRequestBody', () => {
  it('accepts branch: CreateResponseUnitTestRequest', () => {
    const value = {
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
      name: 'test-value',
      parentFolderId: 'test-value',
      type: 'llm',
    } as never;
    expect(() =>
      createTestsRequestBodyResponse.parseOrThrow(createTestsRequestBodyRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: CreateToolCallUnitTestRequest', () => {
    const value = {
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
      name: 'test-value',
      parentFolderId: 'test-value',
      type: 'tool',
    } as never;
    expect(() =>
      createTestsRequestBodyResponse.parseOrThrow(createTestsRequestBodyRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: CreateSimulationTestRequest', () => {
    const value = {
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
      name: 'test-value',
      parentFolderId: 'test-value',
      type: 'simulation',
    } as never;
    expect(() =>
      createTestsRequestBodyResponse.parseOrThrow(createTestsRequestBodyRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
