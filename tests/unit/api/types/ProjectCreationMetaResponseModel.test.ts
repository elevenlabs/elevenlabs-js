import { describe, it, expect } from '@jest/globals';
import {
  projectCreationMetaResponseModel,
  projectCreationMetaResponseModelRequest,
  projectCreationMetaResponseModelResponse,
} from '../../../../src/api/types/ProjectCreationMetaResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ProjectCreationMetaResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { creationProgress: 1, status: 'draft', type: 'blank' } as never;
    const wire = projectCreationMetaResponseModelRequest.jsonOrThrow(value);
    const roundTripped = projectCreationMetaResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric creationProgress', () => {
    const value = { creationProgress: 'not-a-number', status: 'draft', type: 'blank' } as unknown;
    expect(() => projectCreationMetaResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
