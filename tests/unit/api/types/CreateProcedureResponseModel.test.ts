import { describe, it, expect } from '@jest/globals';
import {
  createProcedureResponseModel,
  createProcedureResponseModelRequest,
  createProcedureResponseModelResponse,
} from '../../../../src/api/types/CreateProcedureResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateProcedureResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { procedureId: 'test-value' } as never;
    const wire = createProcedureResponseModelRequest.jsonOrThrow(value);
    const roundTripped = createProcedureResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string procedureId', () => {
    const value = { procedureId: 42 } as unknown;
    expect(() => createProcedureResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
