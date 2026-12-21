import { describe, it, expect } from '@jest/globals';
import {
  agentTestFolderPathSegmentResponseModel,
  agentTestFolderPathSegmentResponseModelRequest,
  agentTestFolderPathSegmentResponseModelResponse,
} from '../../../../src/api/types/AgentTestFolderPathSegmentResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentTestFolderPathSegmentResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { id: 'test-value', name: 'test-value' } as never;
    const wire = agentTestFolderPathSegmentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentTestFolderPathSegmentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = { id: 'test-value' } as never;
    const wire = agentTestFolderPathSegmentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentTestFolderPathSegmentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = { id: 42, name: 'test-value' } as unknown;
    expect(() => agentTestFolderPathSegmentResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
