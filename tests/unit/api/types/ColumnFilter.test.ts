import { describe, it, expect } from '@jest/globals';
import {
  columnFilter,
  columnFilterRequest,
  columnFilterResponse,
} from '../../../../src/api/types/ColumnFilter';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ColumnFilter', () => {
  it('round-trips fully populated', () => {
    const value = { column: 'test-value', operation: 'in', values: ['test-value'] } as never;
    const wire = columnFilterRequest.jsonOrThrow(value);
    const roundTripped = columnFilterResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string column', () => {
    const value = { column: 42, operation: 'in', values: ['test-value'] } as unknown;
    expect(() => columnFilterRequest.jsonOrThrow(value)).toThrow();
  });
});
