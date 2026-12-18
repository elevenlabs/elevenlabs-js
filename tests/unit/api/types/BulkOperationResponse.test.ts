import { describe, it, expect } from '@jest/globals';
import {
  bulkOperationResponse,
  bulkOperationResponseRequest,
  bulkOperationResponseResponse,
} from '../../../../src/api/types/BulkOperationResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BulkOperationResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      batchId: 'test-value',
      operation: 'test-value',
      status: 'pending',
      error: { code: 'test-value', message: 'test-value' },
      counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
      createdAtUnix: 1,
      updatedAtUnix: 1,
      completedAtUnix: 1,
      rows: [
        {
          row: 1,
          status: 'pending',
          workspaceId: 'test-value',
          error: { code: 'test-value', message: 'test-value' },
          result: { key: {} },
        },
      ],
    } as never;
    const wire = bulkOperationResponseRequest.jsonOrThrow(value);
    const roundTripped = bulkOperationResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit error', () => {
    const value = {
      batchId: 'test-value',
      operation: 'test-value',
      status: 'pending',
      counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
      createdAtUnix: 1,
      updatedAtUnix: 1,
      completedAtUnix: 1,
      rows: [
        {
          row: 1,
          status: 'pending',
          workspaceId: 'test-value',
          error: { code: 'test-value', message: 'test-value' },
          result: { key: {} },
        },
      ],
    } as never;
    const wire = bulkOperationResponseRequest.jsonOrThrow(value);
    const roundTripped = bulkOperationResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit completedAtUnix', () => {
    const value = {
      batchId: 'test-value',
      operation: 'test-value',
      status: 'pending',
      error: { code: 'test-value', message: 'test-value' },
      counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
      createdAtUnix: 1,
      updatedAtUnix: 1,
      rows: [
        {
          row: 1,
          status: 'pending',
          workspaceId: 'test-value',
          error: { code: 'test-value', message: 'test-value' },
          result: { key: {} },
        },
      ],
    } as never;
    const wire = bulkOperationResponseRequest.jsonOrThrow(value);
    const roundTripped = bulkOperationResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string batchId', () => {
    const value = {
      batchId: 42,
      operation: 'test-value',
      status: 'pending',
      error: { code: 'test-value', message: 'test-value' },
      counts: { total: 1, succeeded: 1, failed: 1, pending: 1 },
      createdAtUnix: 1,
      updatedAtUnix: 1,
      completedAtUnix: 1,
      rows: [
        {
          row: 1,
          status: 'pending',
          workspaceId: 'test-value',
          error: { code: 'test-value', message: 'test-value' },
          result: { key: {} },
        },
      ],
    } as unknown;
    expect(() => bulkOperationResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
