import { describe, it, expect } from '@jest/globals';
import {
  simulationToolMockBehaviorConfig,
  simulationToolMockBehaviorConfigRequest,
  simulationToolMockBehaviorConfigResponse,
} from '../../../../src/api/types/SimulationToolMockBehaviorConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SimulationToolMockBehaviorConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      mockingStrategy: 'all',
      fallbackStrategy: 'call_real_tool',
      mockedToolIds: ['test-value'],
    } as never;
    const wire = simulationToolMockBehaviorConfigRequest.jsonOrThrow(value);
    const roundTripped = simulationToolMockBehaviorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mockingStrategy', () => {
    const value = { fallbackStrategy: 'call_real_tool', mockedToolIds: ['test-value'] } as never;
    const wire = simulationToolMockBehaviorConfigRequest.jsonOrThrow(value);
    const roundTripped = simulationToolMockBehaviorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fallbackStrategy', () => {
    const value = { mockingStrategy: 'all', mockedToolIds: ['test-value'] } as never;
    const wire = simulationToolMockBehaviorConfigRequest.jsonOrThrow(value);
    const roundTripped = simulationToolMockBehaviorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mockedToolIds', () => {
    const value = { mockingStrategy: 'all', fallbackStrategy: 'call_real_tool' } as never;
    const wire = simulationToolMockBehaviorConfigRequest.jsonOrThrow(value);
    const roundTripped = simulationToolMockBehaviorConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
