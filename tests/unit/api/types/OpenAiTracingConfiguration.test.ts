import { describe, it, expect } from '@jest/globals';
import {
  openAiTracingConfiguration,
  openAiTracingConfigurationRequest,
  openAiTracingConfigurationResponse,
} from '../../../../src/api/types/OpenAiTracingConfiguration';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OpenAiTracingConfiguration', () => {
  it('round-trips fully populated', () => {
    const value = {
      groupId: 'test-value',
      workflowName: 'test-value',
      metadata: { key: {} },
    } as never;
    const wire = openAiTracingConfigurationRequest.jsonOrThrow(value);
    const roundTripped = openAiTracingConfigurationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit groupId', () => {
    const value = { workflowName: 'test-value', metadata: { key: {} } } as never;
    const wire = openAiTracingConfigurationRequest.jsonOrThrow(value);
    const roundTripped = openAiTracingConfigurationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workflowName', () => {
    const value = { groupId: 'test-value', metadata: { key: {} } } as never;
    const wire = openAiTracingConfigurationRequest.jsonOrThrow(value);
    const roundTripped = openAiTracingConfigurationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit metadata', () => {
    const value = { groupId: 'test-value', workflowName: 'test-value' } as never;
    const wire = openAiTracingConfigurationRequest.jsonOrThrow(value);
    const roundTripped = openAiTracingConfigurationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
