import { describe, it, expect } from '@jest/globals';
import {
  whatsAppTemplateTextParam,
  whatsAppTemplateTextParamRequest,
  whatsAppTemplateTextParamResponse,
} from '../../../../src/api/types/WhatsAppTemplateTextParam';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppTemplateTextParam', () => {
  it('round-trips fully populated', () => {
    const value = { parameterName: 'test-value', type: 'text', text: 'test-value' } as never;
    const wire = whatsAppTemplateTextParamRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateTextParamResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parameterName', () => {
    const value = { type: 'text', text: 'test-value' } as never;
    const wire = whatsAppTemplateTextParamRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateTextParamResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = { parameterName: 'test-value', text: 'test-value' } as never;
    const wire = whatsAppTemplateTextParamRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateTextParamResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string text', () => {
    const value = { parameterName: 'test-value', type: 'text', text: 42 } as unknown;
    expect(() => whatsAppTemplateTextParamRequest.jsonOrThrow(value)).toThrow();
  });
});
