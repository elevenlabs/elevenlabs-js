import { describe, it, expect } from '@jest/globals';
import {
  guardrailsV1Output,
  guardrailsV1OutputRequest,
  guardrailsV1OutputResponse,
} from '../../../../src/api/types/GuardrailsV1Output';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GuardrailsV1Output', () => {
  it('round-trips fully populated', () => {
    const value = {
      version: '1',
      focus: { isEnabled: true },
      promptInjection: { isEnabled: true },
      syntheticVoice: { isEnabled: true },
      humanVoice: { isEnabled: true },
      content: { executionMode: 'streaming', config: {}, triggerAction: { type: 'end_call' } },
      custom: { config: {} },
    } as never;
    const wire = guardrailsV1OutputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1OutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit version', () => {
    const value = {
      focus: { isEnabled: true },
      promptInjection: { isEnabled: true },
      syntheticVoice: { isEnabled: true },
      humanVoice: { isEnabled: true },
      content: { executionMode: 'streaming', config: {}, triggerAction: { type: 'end_call' } },
      custom: { config: {} },
    } as never;
    const wire = guardrailsV1OutputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1OutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit focus', () => {
    const value = {
      version: '1',
      promptInjection: { isEnabled: true },
      syntheticVoice: { isEnabled: true },
      humanVoice: { isEnabled: true },
      content: { executionMode: 'streaming', config: {}, triggerAction: { type: 'end_call' } },
      custom: { config: {} },
    } as never;
    const wire = guardrailsV1OutputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1OutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit promptInjection', () => {
    const value = {
      version: '1',
      focus: { isEnabled: true },
      syntheticVoice: { isEnabled: true },
      humanVoice: { isEnabled: true },
      content: { executionMode: 'streaming', config: {}, triggerAction: { type: 'end_call' } },
      custom: { config: {} },
    } as never;
    const wire = guardrailsV1OutputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1OutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit syntheticVoice', () => {
    const value = {
      version: '1',
      focus: { isEnabled: true },
      promptInjection: { isEnabled: true },
      humanVoice: { isEnabled: true },
      content: { executionMode: 'streaming', config: {}, triggerAction: { type: 'end_call' } },
      custom: { config: {} },
    } as never;
    const wire = guardrailsV1OutputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1OutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit humanVoice', () => {
    const value = {
      version: '1',
      focus: { isEnabled: true },
      promptInjection: { isEnabled: true },
      syntheticVoice: { isEnabled: true },
      content: { executionMode: 'streaming', config: {}, triggerAction: { type: 'end_call' } },
      custom: { config: {} },
    } as never;
    const wire = guardrailsV1OutputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1OutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit content', () => {
    const value = {
      version: '1',
      focus: { isEnabled: true },
      promptInjection: { isEnabled: true },
      syntheticVoice: { isEnabled: true },
      humanVoice: { isEnabled: true },
      custom: { config: {} },
    } as never;
    const wire = guardrailsV1OutputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1OutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit custom', () => {
    const value = {
      version: '1',
      focus: { isEnabled: true },
      promptInjection: { isEnabled: true },
      syntheticVoice: { isEnabled: true },
      humanVoice: { isEnabled: true },
      content: { executionMode: 'streaming', config: {}, triggerAction: { type: 'end_call' } },
    } as never;
    const wire = guardrailsV1OutputRequest.jsonOrThrow(value);
    const roundTripped = guardrailsV1OutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
