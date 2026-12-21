import { describe, it, expect } from '@jest/globals';
import {
  procedureDraftRef,
  procedureDraftRefRequest,
  procedureDraftRefResponse,
} from '../../../../src/api/types/ProcedureDraftRef';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ProcedureDraftRef', () => {
  it('round-trips fully populated', () => {
    const value = { procedureId: 'test-value', versionId: {} } as never;
    const wire = procedureDraftRefRequest.jsonOrThrow(value);
    const roundTripped = procedureDraftRefResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit versionId', () => {
    const value = { procedureId: 'test-value' } as never;
    const wire = procedureDraftRefRequest.jsonOrThrow(value);
    const roundTripped = procedureDraftRefResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string procedureId', () => {
    const value = { procedureId: 42, versionId: {} } as unknown;
    expect(() => procedureDraftRefRequest.jsonOrThrow(value)).toThrow();
  });
});
