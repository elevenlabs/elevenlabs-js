import { describe, it, expect } from '@jest/globals';
import {
  agentSuccessfulResponseExample,
  agentSuccessfulResponseExampleRequest,
  agentSuccessfulResponseExampleResponse,
} from '../../../../src/api/types/AgentSuccessfulResponseExample';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentSuccessfulResponseExample', () => {
  it('round-trips fully populated', () => {
    const value = { response: 'test-value', type: 'success' } as never;
    const wire = agentSuccessfulResponseExampleRequest.jsonOrThrow(value);
    const roundTripped = agentSuccessfulResponseExampleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string response', () => {
    const value = { response: 42, type: 'success' } as unknown;
    expect(() => agentSuccessfulResponseExampleRequest.jsonOrThrow(value)).toThrow();
  });
});
