import { describe, it, expect } from '@jest/globals';
import {
  bulkOperationsResponse,
  bulkOperationsResponseRequest,
  bulkOperationsResponseResponse,
} from '../../../../src/api/types/BulkOperationsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BulkOperationsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      bulkOperations: [
        {
          batchId: 'test-value',
          operation: 'test-value',
          status: 'pending',
          error: { code: 'test-value', message: 'test-value' },
          counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
          createdAtUnix: 1,
          updatedAtUnix: 1,
          completedAtUnix: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = bulkOperationsResponseRequest.jsonOrThrow(value);
    const roundTripped = bulkOperationsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      bulkOperations: [
        {
          batchId: 'test-value',
          operation: 'test-value',
          status: 'pending',
          error: { code: 'test-value', message: 'test-value' },
          counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
          createdAtUnix: 1,
          updatedAtUnix: 1,
          completedAtUnix: 1,
        },
      ],
      hasMore: true,
    } as never;
    const wire = bulkOperationsResponseRequest.jsonOrThrow(value);
    const roundTripped = bulkOperationsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      bulkOperations: [
        {
          batchId: 'test-value',
          operation: 'test-value',
          status: 'pending',
          error: { code: 'test-value', message: 'test-value' },
          counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
          createdAtUnix: 1,
          updatedAtUnix: 1,
          completedAtUnix: 1,
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = bulkOperationsResponseRequest.jsonOrThrow(value);
    const roundTripped = bulkOperationsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
