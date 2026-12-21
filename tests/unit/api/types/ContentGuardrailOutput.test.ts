import { describe, it, expect } from '@jest/globals';
import {
  contentGuardrailOutput,
  contentGuardrailOutputRequest,
  contentGuardrailOutputResponse,
} from '../../../../src/api/types/ContentGuardrailOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ContentGuardrailOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      executionMode: 'streaming',
      config: {
        sexual: { isEnabled: true },
        violence: { isEnabled: true },
        harassment: { isEnabled: true },
        selfHarm: { isEnabled: true },
        profanity: { isEnabled: true },
        religionOrPolitics: { isEnabled: true },
        medicalAndLegalInformation: { isEnabled: true },
      },
      triggerAction: { type: 'end_call' },
    } as never;
    const wire = contentGuardrailOutputRequest.jsonOrThrow(value);
    const roundTripped = contentGuardrailOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit executionMode', () => {
    const value = {
      config: {
        sexual: { isEnabled: true },
        violence: { isEnabled: true },
        harassment: { isEnabled: true },
        selfHarm: { isEnabled: true },
        profanity: { isEnabled: true },
        religionOrPolitics: { isEnabled: true },
        medicalAndLegalInformation: { isEnabled: true },
      },
      triggerAction: { type: 'end_call' },
    } as never;
    const wire = contentGuardrailOutputRequest.jsonOrThrow(value);
    const roundTripped = contentGuardrailOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit config', () => {
    const value = { executionMode: 'streaming', triggerAction: { type: 'end_call' } } as never;
    const wire = contentGuardrailOutputRequest.jsonOrThrow(value);
    const roundTripped = contentGuardrailOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit triggerAction', () => {
    const value = {
      executionMode: 'streaming',
      config: {
        sexual: { isEnabled: true },
        violence: { isEnabled: true },
        harassment: { isEnabled: true },
        selfHarm: { isEnabled: true },
        profanity: { isEnabled: true },
        religionOrPolitics: { isEnabled: true },
        medicalAndLegalInformation: { isEnabled: true },
      },
    } as never;
    const wire = contentGuardrailOutputRequest.jsonOrThrow(value);
    const roundTripped = contentGuardrailOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
