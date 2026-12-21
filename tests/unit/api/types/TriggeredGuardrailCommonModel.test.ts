import { describe, it, expect } from '@jest/globals';
import {
  triggeredGuardrailCommonModel,
  triggeredGuardrailCommonModelRequest,
  triggeredGuardrailCommonModelResponse,
} from '../../../../src/api/types/TriggeredGuardrailCommonModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TriggeredGuardrailCommonModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      guardrailType: 'custom',
      guardrailName: 'test-value',
      executionMode: 'streaming',
      guardrailDetails: { rationale: 'test-value', type: 'llm' },
    } as never;
    const wire = triggeredGuardrailCommonModelRequest.jsonOrThrow(value);
    const roundTripped = triggeredGuardrailCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit guardrailName', () => {
    const value = {
      guardrailType: 'custom',
      executionMode: 'streaming',
      guardrailDetails: { rationale: 'test-value', type: 'llm' },
    } as never;
    const wire = triggeredGuardrailCommonModelRequest.jsonOrThrow(value);
    const roundTripped = triggeredGuardrailCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit executionMode', () => {
    const value = {
      guardrailType: 'custom',
      guardrailName: 'test-value',
      guardrailDetails: { rationale: 'test-value', type: 'llm' },
    } as never;
    const wire = triggeredGuardrailCommonModelRequest.jsonOrThrow(value);
    const roundTripped = triggeredGuardrailCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit guardrailDetails', () => {
    const value = {
      guardrailType: 'custom',
      guardrailName: 'test-value',
      executionMode: 'streaming',
    } as never;
    const wire = triggeredGuardrailCommonModelRequest.jsonOrThrow(value);
    const roundTripped = triggeredGuardrailCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
