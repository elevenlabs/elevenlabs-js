import { describe, it, expect } from '@jest/globals';
import {
  knowledgeBaseBulkDeleteSuccessfulResponseModel,
  knowledgeBaseBulkDeleteSuccessfulResponseModelRequest,
  knowledgeBaseBulkDeleteSuccessfulResponseModelResponse,
} from '../../../../src/api/types/KnowledgeBaseBulkDeleteSuccessfulResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('KnowledgeBaseBulkDeleteSuccessfulResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { data: { id: 'test-value' } } as never;
    const wire = knowledgeBaseBulkDeleteSuccessfulResponseModelRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseBulkDeleteSuccessfulResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
