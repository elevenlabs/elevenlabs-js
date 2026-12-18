import { describe, it, expect } from '@jest/globals';
import {
  selfSubagent,
  selfSubagentRequest,
  selfSubagentResponse,
} from '../../../../src/api/types/SelfSubagent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SelfSubagent', () => {
  it('round-trips fully populated', () => {
    const value = {
      executionMode: 'immediate',
      timeoutSecs: 10,
      description: 'test-value',
    } as never;
    const wire = selfSubagentRequest.jsonOrThrow(value);
    const roundTripped = selfSubagentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit executionMode', () => {
    const value = { timeoutSecs: 10, description: 'test-value' } as never;
    const wire = selfSubagentRequest.jsonOrThrow(value);
    const roundTripped = selfSubagentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timeoutSecs', () => {
    const value = { executionMode: 'immediate', description: 'test-value' } as never;
    const wire = selfSubagentRequest.jsonOrThrow(value);
    const roundTripped = selfSubagentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = { executionMode: 'immediate', timeoutSecs: 10 } as never;
    const wire = selfSubagentRequest.jsonOrThrow(value);
    const roundTripped = selfSubagentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
