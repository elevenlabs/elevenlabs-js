import { describe, it, expect } from '@jest/globals';
import {
  agentAnalysisItemsOutput,
  agentAnalysisItemsOutputRequest,
  agentAnalysisItemsOutputResponse,
} from '../../../../src/api/types/AgentAnalysisItemsOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentAnalysisItemsOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      evaluationCriteria: [
        {
          source: 'user',
          analysisItemId: 'test-value',
          versionId: 'test-value',
          additionalVersionIds: ['test-value'],
          weight: 1,
        },
      ],
      dataCollection: [{ source: 'user', analysisItemId: 'test-value', versionId: 'test-value' }],
    } as never;
    const wire = agentAnalysisItemsOutputRequest.jsonOrThrow(value);
    const roundTripped = agentAnalysisItemsOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit evaluationCriteria', () => {
    const value = {
      dataCollection: [{ source: 'user', analysisItemId: 'test-value', versionId: 'test-value' }],
    } as never;
    const wire = agentAnalysisItemsOutputRequest.jsonOrThrow(value);
    const roundTripped = agentAnalysisItemsOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dataCollection', () => {
    const value = {
      evaluationCriteria: [
        {
          source: 'user',
          analysisItemId: 'test-value',
          versionId: 'test-value',
          additionalVersionIds: ['test-value'],
          weight: 1,
        },
      ],
    } as never;
    const wire = agentAnalysisItemsOutputRequest.jsonOrThrow(value);
    const roundTripped = agentAnalysisItemsOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
