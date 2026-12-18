import { describe, it, expect } from '@jest/globals';
import {
  runAgentTestsRequestModel,
  runAgentTestsRequestModelRequest,
  runAgentTestsRequestModelResponse,
} from '../../../../../../src/api/resources/agents/types/RunAgentTestsRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RunAgentTestsRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      tests: [
        {
          testId: 'test-value',
          workflowNodeId: 'test-value',
          rootFolderId: 'test-value',
          rootFolderName: 'test-value',
        },
      ],
      agentConfigOverride: {
        conversationConfig: {},
        platformSettings: {
          archived: true,
          summaryLanguage: 'test-value',
          autoTranslateTranscriptToAppLanguage: true,
        },
        workflow: { preventSubagentLoops: true },
      },
      branchId: 'test-value',
      repeatCount: 1,
    } as never;
    const wire = runAgentTestsRequestModelRequest.jsonOrThrow(value);
    const roundTripped = runAgentTestsRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      tests: [
        {
          testId: 'test-value',
          workflowNodeId: 'test-value',
          rootFolderId: 'test-value',
          rootFolderName: 'test-value',
        },
      ],
      agentConfigOverride: {
        conversationConfig: {},
        platformSettings: {
          archived: true,
          summaryLanguage: 'test-value',
          autoTranslateTranscriptToAppLanguage: true,
        },
        workflow: { preventSubagentLoops: true },
      },
      branchId: 'test-value',
      repeatCount: 1,
    } as never;
    const wire = runAgentTestsRequestModelRequest.jsonOrThrow(value);
    const roundTripped = runAgentTestsRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentConfigOverride', () => {
    const value = {
      name: 'test-value',
      tests: [
        {
          testId: 'test-value',
          workflowNodeId: 'test-value',
          rootFolderId: 'test-value',
          rootFolderName: 'test-value',
        },
      ],
      branchId: 'test-value',
      repeatCount: 1,
    } as never;
    const wire = runAgentTestsRequestModelRequest.jsonOrThrow(value);
    const roundTripped = runAgentTestsRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      name: 'test-value',
      tests: [
        {
          testId: 'test-value',
          workflowNodeId: 'test-value',
          rootFolderId: 'test-value',
          rootFolderName: 'test-value',
        },
      ],
      agentConfigOverride: {
        conversationConfig: {},
        platformSettings: {
          archived: true,
          summaryLanguage: 'test-value',
          autoTranslateTranscriptToAppLanguage: true,
        },
        workflow: { preventSubagentLoops: true },
      },
      repeatCount: 1,
    } as never;
    const wire = runAgentTestsRequestModelRequest.jsonOrThrow(value);
    const roundTripped = runAgentTestsRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit repeatCount', () => {
    const value = {
      name: 'test-value',
      tests: [
        {
          testId: 'test-value',
          workflowNodeId: 'test-value',
          rootFolderId: 'test-value',
          rootFolderName: 'test-value',
        },
      ],
      agentConfigOverride: {
        conversationConfig: {},
        platformSettings: {
          archived: true,
          summaryLanguage: 'test-value',
          autoTranslateTranscriptToAppLanguage: true,
        },
        workflow: { preventSubagentLoops: true },
      },
      branchId: 'test-value',
    } as never;
    const wire = runAgentTestsRequestModelRequest.jsonOrThrow(value);
    const roundTripped = runAgentTestsRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
