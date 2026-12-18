import { describe, it, expect } from '@jest/globals';
import {
  agentRule,
  agentRuleRequest,
  agentRuleResponse,
} from '../../../../src/api/types/AgentRule';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentRule', () => {
  it('round-trips fully populated', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      priority: 'strict',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = agentRuleRequest.jsonOrThrow(value);
    const roundTripped = agentRuleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit priority', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = agentRuleRequest.jsonOrThrow(value);
    const roundTripped = agentRuleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      priority: 'strict',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = agentRuleRequest.jsonOrThrow(value);
    const roundTripped = agentRuleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdAtUnix', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      priority: 'strict',
      id: 'test-value',
      updatedAtUnix: 1,
    } as never;
    const wire = agentRuleRequest.jsonOrThrow(value);
    const roundTripped = agentRuleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit updatedAtUnix', () => {
    const value = {
      title: 'test-value',
      description: 'test-value',
      priority: 'strict',
      id: 'test-value',
      createdAtUnix: 1,
    } as never;
    const wire = agentRuleRequest.jsonOrThrow(value);
    const roundTripped = agentRuleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string title', () => {
    const value = {
      title: 42,
      description: 'test-value',
      priority: 'strict',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as unknown;
    expect(() => agentRuleRequest.jsonOrThrow(value)).toThrow();
  });
});
