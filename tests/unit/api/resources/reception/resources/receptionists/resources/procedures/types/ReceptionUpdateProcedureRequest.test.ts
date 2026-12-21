import { describe, it, expect } from '@jest/globals';
import {
  receptionUpdateProcedureRequest,
  receptionUpdateProcedureRequestRequest,
  receptionUpdateProcedureRequestResponse,
} from '../../../../../../../../../../src/api/resources/reception/resources/receptionists/resources/procedures/types/ReceptionUpdateProcedureRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionUpdateProcedureRequest', () => {
  it('round-trips fully populated', () => {
    const value = { name: 'test-value', trigger: 'test-value', body: 'test-value' } as never;
    const wire = receptionUpdateProcedureRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProcedureRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit body', () => {
    const value = { name: 'test-value', trigger: 'test-value' } as never;
    const wire = receptionUpdateProcedureRequestRequest.jsonOrThrow(value);
    const roundTripped = receptionUpdateProcedureRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = { name: 42, trigger: 'test-value', body: 'test-value' } as unknown;
    expect(() => receptionUpdateProcedureRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
