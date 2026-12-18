import { describe, it, expect } from '@jest/globals';
import {
  whatsAppTemplateButtonComponentParams,
  whatsAppTemplateButtonComponentParamsRequest,
  whatsAppTemplateButtonComponentParamsResponse,
} from '../../../../src/api/types/WhatsAppTemplateButtonComponentParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppTemplateButtonComponentParams', () => {
  it('round-trips fully populated', () => {
    const value = {
      parameters: [{ parameterName: 'test-value', type: 'text', text: 'test-value' }],
      index: 1,
      subType: 'test-value',
    } as never;
    const wire = whatsAppTemplateButtonComponentParamsRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateButtonComponentParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric index', () => {
    const value = {
      parameters: [{ parameterName: 'test-value', type: 'text', text: 'test-value' }],
      index: 'not-a-number',
      subType: 'test-value',
    } as unknown;
    expect(() => whatsAppTemplateButtonComponentParamsRequest.jsonOrThrow(value)).toThrow();
  });
});
