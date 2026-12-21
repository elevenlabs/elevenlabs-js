import { describe, it, expect } from '@jest/globals';
import {
  listProceduresResponseModel,
  listProceduresResponseModelRequest,
  listProceduresResponseModelResponse,
} from '../../../../src/api/types/ListProceduresResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListProceduresResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      procedures: [
        {
          procedureId: 'test-value',
          versionId: 'test-value',
          name: 'test-value',
          type: 'free_form',
          trigger: 'test-value',
          referencedToolIds: ['test-value'],
          referencedKbIds: ['test-value'],
          referencedProcedureIds: ['test-value'],
          referencedDynamicVariables: ['test-value'],
          writtenDynamicVariables: ['test-value'],
          folderParentId: 'test-value',
          visibility: { expression: { type: 'string_literal', value: 'test-value' } },
          hasDraft: true,
        },
      ],
    } as never;
    const wire = listProceduresResponseModelRequest.jsonOrThrow(value);
    const roundTripped = listProceduresResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
