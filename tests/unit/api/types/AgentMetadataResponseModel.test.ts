import { describe, it, expect } from '@jest/globals';
import {
  agentMetadataResponseModel,
  agentMetadataResponseModelRequest,
  agentMetadataResponseModelResponse,
} from '../../../../src/api/types/AgentMetadataResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentMetadataResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { createdAtUnixSecs: 1, updatedAtUnixSecs: 1 } as never;
    const wire = agentMetadataResponseModelRequest.jsonOrThrow(value);
    const roundTripped = agentMetadataResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric createdAtUnixSecs', () => {
    const value = { createdAtUnixSecs: 'not-a-number', updatedAtUnixSecs: 1 } as unknown;
    expect(() => agentMetadataResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
