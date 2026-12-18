import { describe, it, expect } from '@jest/globals';
import {
  whatsAppTemplateImageParamDetails,
  whatsAppTemplateImageParamDetailsRequest,
  whatsAppTemplateImageParamDetailsResponse,
} from '../../../../src/api/types/WhatsAppTemplateImageParamDetails';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppTemplateImageParamDetails', () => {
  it('round-trips fully populated', () => {
    const value = { link: 'test-value' } as never;
    const wire = whatsAppTemplateImageParamDetailsRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateImageParamDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string link', () => {
    const value = { link: 42 } as unknown;
    expect(() => whatsAppTemplateImageParamDetailsRequest.jsonOrThrow(value)).toThrow();
  });
});
