import { describe, it, expect } from '@jest/globals';
import {
  runConversationEvaluationsRequest,
  runConversationEvaluationsRequestRequest,
  runConversationEvaluationsRequestResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/conversations/resources/analysis/types/RunConversationEvaluationsRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('RunConversationEvaluationsRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      evaluationId: 'test-value',
      scope: 'conversation',
      evaluatedAgentId: 'test-value',
      evaluatedBranchId: 'test-value',
    } as never;
    const wire = runConversationEvaluationsRequestRequest.jsonOrThrow(value);
    const roundTripped = runConversationEvaluationsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scope', () => {
    const value = {
      evaluationId: 'test-value',
      evaluatedAgentId: 'test-value',
      evaluatedBranchId: 'test-value',
    } as never;
    const wire = runConversationEvaluationsRequestRequest.jsonOrThrow(value);
    const roundTripped = runConversationEvaluationsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit evaluatedAgentId', () => {
    const value = {
      evaluationId: 'test-value',
      scope: 'conversation',
      evaluatedBranchId: 'test-value',
    } as never;
    const wire = runConversationEvaluationsRequestRequest.jsonOrThrow(value);
    const roundTripped = runConversationEvaluationsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit evaluatedBranchId', () => {
    const value = {
      evaluationId: 'test-value',
      scope: 'conversation',
      evaluatedAgentId: 'test-value',
    } as never;
    const wire = runConversationEvaluationsRequestRequest.jsonOrThrow(value);
    const roundTripped = runConversationEvaluationsRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string evaluationId', () => {
    const value = {
      evaluationId: 42,
      scope: 'conversation',
      evaluatedAgentId: 'test-value',
      evaluatedBranchId: 'test-value',
    } as unknown;
    expect(() => runConversationEvaluationsRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
