import { describe, it, expect } from '@jest/globals';
import {
  procedureValidationError,
  procedureValidationErrorRequest,
  procedureValidationErrorResponse,
} from '../../../../src/api/types/ProcedureValidationError';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ProcedureValidationError', () => {
  it('round-trips fully populated', () => {
    const value = { path: 'test-value', message: 'test-value' } as never;
    const wire = procedureValidationErrorRequest.jsonOrThrow(value);
    const roundTripped = procedureValidationErrorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string path', () => {
    const value = { path: 42, message: 'test-value' } as unknown;
    expect(() => procedureValidationErrorRequest.jsonOrThrow(value)).toThrow();
  });
});
