import { describe, it, expect } from '@jest/globals';
import {
  bulkOperationRowResponse,
  bulkOperationRowResponseRequest,
  bulkOperationRowResponseResponse,
} from '../../../../src/api/types/BulkOperationRowResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BulkOperationRowResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      row: 1,
      status: 'pending',
      workspaceId: 'test-value',
      error: { code: 'test-value', message: 'test-value' },
      result: { key: {} },
    } as never;
    const wire = bulkOperationRowResponseRequest.jsonOrThrow(value);
    const roundTripped = bulkOperationRowResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workspaceId', () => {
    const value = {
      row: 1,
      status: 'pending',
      error: { code: 'test-value', message: 'test-value' },
      result: { key: {} },
    } as never;
    const wire = bulkOperationRowResponseRequest.jsonOrThrow(value);
    const roundTripped = bulkOperationRowResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit error', () => {
    const value = {
      row: 1,
      status: 'pending',
      workspaceId: 'test-value',
      result: { key: {} },
    } as never;
    const wire = bulkOperationRowResponseRequest.jsonOrThrow(value);
    const roundTripped = bulkOperationRowResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit result', () => {
    const value = {
      row: 1,
      status: 'pending',
      workspaceId: 'test-value',
      error: { code: 'test-value', message: 'test-value' },
    } as never;
    const wire = bulkOperationRowResponseRequest.jsonOrThrow(value);
    const roundTripped = bulkOperationRowResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric row', () => {
    const value = {
      row: 'not-a-number',
      status: 'pending',
      workspaceId: 'test-value',
      error: { code: 'test-value', message: 'test-value' },
      result: { key: {} },
    } as unknown;
    expect(() => bulkOperationRowResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
