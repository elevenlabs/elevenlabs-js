import { describe, it, expect } from '@jest/globals';
import {
  whatsAppTemplateHeaderComponentParams,
  whatsAppTemplateHeaderComponentParamsRequest,
  whatsAppTemplateHeaderComponentParamsResponse,
} from '../../../../src/api/types/WhatsAppTemplateHeaderComponentParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppTemplateHeaderComponentParams', () => {
  it('round-trips fully populated', () => {
    const value = {
      parameters: [{ parameterName: 'test-value', text: 'test-value', type: 'text' }],
    } as never;
    const wire = whatsAppTemplateHeaderComponentParamsRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateHeaderComponentParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
