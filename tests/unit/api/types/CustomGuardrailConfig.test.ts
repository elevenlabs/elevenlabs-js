import { describe, it, expect } from '@jest/globals';
import {
  customGuardrailConfig,
  customGuardrailConfigRequest,
  customGuardrailConfigResponse,
} from '../../../../src/api/types/CustomGuardrailConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CustomGuardrailConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      isEnabled: true,
      name: 'test-value',
      prompt: 'test-value',
      executionMode: 'streaming',
      model: 'gemini-2.5-flash-lite',
      serviceTier: 'standard',
      historyMessageCount: 0,
      triggerAction: { type: 'end_call' },
      includeRationale: true,
      evaluateFullResponseOnly: true,
    } as never;
    const wire = customGuardrailConfigRequest.jsonOrThrow(value);
    const roundTripped = customGuardrailConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isEnabled', () => {
    const value = {
      name: 'test-value',
      prompt: 'test-value',
      executionMode: 'streaming',
      model: 'gemini-2.5-flash-lite',
      serviceTier: 'standard',
      historyMessageCount: 0,
      triggerAction: { type: 'end_call' },
      includeRationale: true,
      evaluateFullResponseOnly: true,
    } as never;
    const wire = customGuardrailConfigRequest.jsonOrThrow(value);
    const roundTripped = customGuardrailConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit executionMode', () => {
    const value = {
      isEnabled: true,
      name: 'test-value',
      prompt: 'test-value',
      model: 'gemini-2.5-flash-lite',
      serviceTier: 'standard',
      historyMessageCount: 0,
      triggerAction: { type: 'end_call' },
      includeRationale: true,
      evaluateFullResponseOnly: true,
    } as never;
    const wire = customGuardrailConfigRequest.jsonOrThrow(value);
    const roundTripped = customGuardrailConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit model', () => {
    const value = {
      isEnabled: true,
      name: 'test-value',
      prompt: 'test-value',
      executionMode: 'streaming',
      serviceTier: 'standard',
      historyMessageCount: 0,
      triggerAction: { type: 'end_call' },
      includeRationale: true,
      evaluateFullResponseOnly: true,
    } as never;
    const wire = customGuardrailConfigRequest.jsonOrThrow(value);
    const roundTripped = customGuardrailConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit serviceTier', () => {
    const value = {
      isEnabled: true,
      name: 'test-value',
      prompt: 'test-value',
      executionMode: 'streaming',
      model: 'gemini-2.5-flash-lite',
      historyMessageCount: 0,
      triggerAction: { type: 'end_call' },
      includeRationale: true,
      evaluateFullResponseOnly: true,
    } as never;
    const wire = customGuardrailConfigRequest.jsonOrThrow(value);
    const roundTripped = customGuardrailConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit historyMessageCount', () => {
    const value = {
      isEnabled: true,
      name: 'test-value',
      prompt: 'test-value',
      executionMode: 'streaming',
      model: 'gemini-2.5-flash-lite',
      serviceTier: 'standard',
      triggerAction: { type: 'end_call' },
      includeRationale: true,
      evaluateFullResponseOnly: true,
    } as never;
    const wire = customGuardrailConfigRequest.jsonOrThrow(value);
    const roundTripped = customGuardrailConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit triggerAction', () => {
    const value = {
      isEnabled: true,
      name: 'test-value',
      prompt: 'test-value',
      executionMode: 'streaming',
      model: 'gemini-2.5-flash-lite',
      serviceTier: 'standard',
      historyMessageCount: 0,
      includeRationale: true,
      evaluateFullResponseOnly: true,
    } as never;
    const wire = customGuardrailConfigRequest.jsonOrThrow(value);
    const roundTripped = customGuardrailConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit includeRationale', () => {
    const value = {
      isEnabled: true,
      name: 'test-value',
      prompt: 'test-value',
      executionMode: 'streaming',
      model: 'gemini-2.5-flash-lite',
      serviceTier: 'standard',
      historyMessageCount: 0,
      triggerAction: { type: 'end_call' },
      evaluateFullResponseOnly: true,
    } as never;
    const wire = customGuardrailConfigRequest.jsonOrThrow(value);
    const roundTripped = customGuardrailConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit evaluateFullResponseOnly', () => {
    const value = {
      isEnabled: true,
      name: 'test-value',
      prompt: 'test-value',
      executionMode: 'streaming',
      model: 'gemini-2.5-flash-lite',
      serviceTier: 'standard',
      historyMessageCount: 0,
      triggerAction: { type: 'end_call' },
      includeRationale: true,
    } as never;
    const wire = customGuardrailConfigRequest.jsonOrThrow(value);
    const roundTripped = customGuardrailConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      isEnabled: true,
      name: 42,
      prompt: 'test-value',
      executionMode: 'streaming',
      model: 'gemini-2.5-flash-lite',
      serviceTier: 'standard',
      historyMessageCount: 0,
      triggerAction: { type: 'end_call' },
      includeRationale: true,
      evaluateFullResponseOnly: true,
    } as unknown;
    expect(() => customGuardrailConfigRequest.jsonOrThrow(value)).toThrow();
  });
});
