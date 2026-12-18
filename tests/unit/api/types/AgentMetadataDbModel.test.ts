import { describe, it, expect } from '@jest/globals';
import {
  agentMetadataDbModel,
  agentMetadataDbModelRequest,
  agentMetadataDbModelResponse,
} from '../../../../src/api/types/AgentMetadataDbModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentMetadataDbModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      createdAtUnixSecs: 1,
      updatedAtUnixSecs: 1,
      createdFrom: 'cli',
      lastUpdatedFrom: 'cli',
    } as never;
    const wire = agentMetadataDbModelRequest.jsonOrThrow(value);
    const roundTripped = agentMetadataDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdFrom', () => {
    const value = { createdAtUnixSecs: 1, updatedAtUnixSecs: 1, lastUpdatedFrom: 'cli' } as never;
    const wire = agentMetadataDbModelRequest.jsonOrThrow(value);
    const roundTripped = agentMetadataDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit lastUpdatedFrom', () => {
    const value = { createdAtUnixSecs: 1, updatedAtUnixSecs: 1, createdFrom: 'cli' } as never;
    const wire = agentMetadataDbModelRequest.jsonOrThrow(value);
    const roundTripped = agentMetadataDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric createdAtUnixSecs', () => {
    const value = {
      createdAtUnixSecs: 'not-a-number',
      updatedAtUnixSecs: 1,
      createdFrom: 'cli',
      lastUpdatedFrom: 'cli',
    } as unknown;
    expect(() => agentMetadataDbModelRequest.jsonOrThrow(value)).toThrow();
  });
});
