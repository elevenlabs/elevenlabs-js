import { describe, it, expect } from '@jest/globals';
import {
  agentResponse,
  agentResponseRequest,
  agentResponseResponse,
} from '../../../../src/api/types/AgentResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentResponse', () => {
  it('round-trips fully populated', () => {
    const value = { eventId: 1, content: 'test-value', isFinal: true } as never;
    const wire = agentResponseRequest.jsonOrThrow(value);
    const roundTripped = agentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit content', () => {
    const value = { eventId: 1, isFinal: true } as never;
    const wire = agentResponseRequest.jsonOrThrow(value);
    const roundTripped = agentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isFinal', () => {
    const value = { eventId: 1, content: 'test-value' } as never;
    const wire = agentResponseRequest.jsonOrThrow(value);
    const roundTripped = agentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric eventId', () => {
    const value = { eventId: 'not-a-number', content: 'test-value', isFinal: true } as unknown;
    expect(() => agentResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
