import { describe, it, expect } from '@jest/globals';
import {
  whatsAppTemplateLocationParamDetails,
  whatsAppTemplateLocationParamDetailsRequest,
  whatsAppTemplateLocationParamDetailsResponse,
} from '../../../../src/api/types/WhatsAppTemplateLocationParamDetails';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppTemplateLocationParamDetails', () => {
  it('round-trips fully populated', () => {
    const value = {
      latitude: 'test-value',
      longitude: 'test-value',
      name: 'test-value',
      address: 'test-value',
    } as never;
    const wire = whatsAppTemplateLocationParamDetailsRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateLocationParamDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string latitude', () => {
    const value = {
      latitude: 42,
      longitude: 'test-value',
      name: 'test-value',
      address: 'test-value',
    } as unknown;
    expect(() => whatsAppTemplateLocationParamDetailsRequest.jsonOrThrow(value)).toThrow();
  });
});
