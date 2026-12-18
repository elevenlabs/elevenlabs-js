import { describe, it, expect } from '@jest/globals';
import {
  attachedUserEvaluationRef,
  attachedUserEvaluationRefRequest,
  attachedUserEvaluationRefResponse,
} from '../../../../src/api/types/AttachedUserEvaluationRef';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AttachedUserEvaluationRef', () => {
  it('round-trips fully populated', () => {
    const value = {
      analysisItemId: 'test-value',
      versionId: 'test-value',
      additionalVersionIds: ['test-value'],
      scope: 'conversation',
      weight: 1,
    } as never;
    const wire = attachedUserEvaluationRefRequest.jsonOrThrow(value);
    const roundTripped = attachedUserEvaluationRefResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit versionId', () => {
    const value = {
      analysisItemId: 'test-value',
      additionalVersionIds: ['test-value'],
      scope: 'conversation',
      weight: 1,
    } as never;
    const wire = attachedUserEvaluationRefRequest.jsonOrThrow(value);
    const roundTripped = attachedUserEvaluationRefResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit additionalVersionIds', () => {
    const value = {
      analysisItemId: 'test-value',
      versionId: 'test-value',
      scope: 'conversation',
      weight: 1,
    } as never;
    const wire = attachedUserEvaluationRefRequest.jsonOrThrow(value);
    const roundTripped = attachedUserEvaluationRefResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scope', () => {
    const value = {
      analysisItemId: 'test-value',
      versionId: 'test-value',
      additionalVersionIds: ['test-value'],
      weight: 1,
    } as never;
    const wire = attachedUserEvaluationRefRequest.jsonOrThrow(value);
    const roundTripped = attachedUserEvaluationRefResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit weight', () => {
    const value = {
      analysisItemId: 'test-value',
      versionId: 'test-value',
      additionalVersionIds: ['test-value'],
      scope: 'conversation',
    } as never;
    const wire = attachedUserEvaluationRefRequest.jsonOrThrow(value);
    const roundTripped = attachedUserEvaluationRefResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string analysisItemId', () => {
    const value = {
      analysisItemId: 42,
      versionId: 'test-value',
      additionalVersionIds: ['test-value'],
      scope: 'conversation',
      weight: 1,
    } as unknown;
    expect(() => attachedUserEvaluationRefRequest.jsonOrThrow(value)).toThrow();
  });
});
