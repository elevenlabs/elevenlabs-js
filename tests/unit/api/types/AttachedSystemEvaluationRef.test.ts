import { describe, it, expect } from '@jest/globals';
import {
  attachedSystemEvaluationRef,
  attachedSystemEvaluationRefRequest,
  attachedSystemEvaluationRefResponse,
} from '../../../../src/api/types/AttachedSystemEvaluationRef';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AttachedSystemEvaluationRef', () => {
  it('round-trips fully populated', () => {
    const value = {
      analysisItemId: '__system_eval_criteria_sentiment',
      scope: 'conversation',
      weight: 1,
    } as never;
    const wire = attachedSystemEvaluationRefRequest.jsonOrThrow(value);
    const roundTripped = attachedSystemEvaluationRefResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scope', () => {
    const value = { analysisItemId: '__system_eval_criteria_sentiment', weight: 1 } as never;
    const wire = attachedSystemEvaluationRefRequest.jsonOrThrow(value);
    const roundTripped = attachedSystemEvaluationRefResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit weight', () => {
    const value = {
      analysisItemId: '__system_eval_criteria_sentiment',
      scope: 'conversation',
    } as never;
    const wire = attachedSystemEvaluationRefRequest.jsonOrThrow(value);
    const roundTripped = attachedSystemEvaluationRefResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
