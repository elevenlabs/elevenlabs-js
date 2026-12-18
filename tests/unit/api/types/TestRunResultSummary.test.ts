import { describe, it, expect } from '@jest/globals';
import {
  testRunResultSummary,
  testRunResultSummaryRequest,
  testRunResultSummaryResponse,
} from '../../../../src/api/types/TestRunResultSummary';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TestRunResultSummary', () => {
  it('round-trips fully populated', () => {
    const value = {
      testId: 'test-value',
      testName: 'test-value',
      workflowNodeId: 'test-value',
      buckets: [
        {
          testRunIds: ['test-value'],
          title: 'test-value',
          reason: 'test-value',
          status: 'pending',
        },
      ],
    } as never;
    const wire = testRunResultSummaryRequest.jsonOrThrow(value);
    const roundTripped = testRunResultSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workflowNodeId', () => {
    const value = {
      testId: 'test-value',
      testName: 'test-value',
      buckets: [
        {
          testRunIds: ['test-value'],
          title: 'test-value',
          reason: 'test-value',
          status: 'pending',
        },
      ],
    } as never;
    const wire = testRunResultSummaryRequest.jsonOrThrow(value);
    const roundTripped = testRunResultSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string testId', () => {
    const value = {
      testId: 42,
      testName: 'test-value',
      workflowNodeId: 'test-value',
      buckets: [
        {
          testRunIds: ['test-value'],
          title: 'test-value',
          reason: 'test-value',
          status: 'pending',
        },
      ],
    } as unknown;
    expect(() => testRunResultSummaryRequest.jsonOrThrow(value)).toThrow();
  });
});
