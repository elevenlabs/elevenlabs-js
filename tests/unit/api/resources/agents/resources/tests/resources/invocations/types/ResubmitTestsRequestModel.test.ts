import { describe, it, expect } from '@jest/globals';
import {
  resubmitTestsRequestModel,
  resubmitTestsRequestModelRequest,
  resubmitTestsRequestModelResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/tests/resources/invocations/types/ResubmitTestsRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResubmitTestsRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      testRunIds: ['test-value'],
      agentConfigOverride: {
        conversationConfig: {},
        platformSettings: {
          archived: true,
          summaryLanguage: 'test-value',
          autoTranslateTranscriptToAppLanguage: true,
        },
        workflow: { preventSubagentLoops: true },
      },
      agentId: 'test-value',
      branchId: 'test-value',
    } as never;
    const wire = resubmitTestsRequestModelRequest.jsonOrThrow(value);
    const roundTripped = resubmitTestsRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentConfigOverride', () => {
    const value = {
      testRunIds: ['test-value'],
      agentId: 'test-value',
      branchId: 'test-value',
    } as never;
    const wire = resubmitTestsRequestModelRequest.jsonOrThrow(value);
    const roundTripped = resubmitTestsRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit branchId', () => {
    const value = {
      testRunIds: ['test-value'],
      agentConfigOverride: {
        conversationConfig: {},
        platformSettings: {
          archived: true,
          summaryLanguage: 'test-value',
          autoTranslateTranscriptToAppLanguage: true,
        },
        workflow: { preventSubagentLoops: true },
      },
      agentId: 'test-value',
    } as never;
    const wire = resubmitTestsRequestModelRequest.jsonOrThrow(value);
    const roundTripped = resubmitTestsRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = {
      testRunIds: ['test-value'],
      agentConfigOverride: {
        conversationConfig: {},
        platformSettings: {
          archived: true,
          summaryLanguage: 'test-value',
          autoTranslateTranscriptToAppLanguage: true,
        },
        workflow: { preventSubagentLoops: true },
      },
      agentId: 42,
      branchId: 'test-value',
    } as unknown;
    expect(() => resubmitTestsRequestModelRequest.jsonOrThrow(value)).toThrow();
  });
});
