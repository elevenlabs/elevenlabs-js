import { describe, it, expect } from '@jest/globals';
import {
  whatsAppTemplateDocumentParamDetails,
  whatsAppTemplateDocumentParamDetailsRequest,
  whatsAppTemplateDocumentParamDetailsResponse,
} from '../../../../src/api/types/WhatsAppTemplateDocumentParamDetails';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppTemplateDocumentParamDetails', () => {
  it('round-trips fully populated', () => {
    const value = { link: 'test-value', filename: 'test-value' } as never;
    const wire = whatsAppTemplateDocumentParamDetailsRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateDocumentParamDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit filename', () => {
    const value = { link: 'test-value' } as never;
    const wire = whatsAppTemplateDocumentParamDetailsRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateDocumentParamDetailsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string link', () => {
    const value = { link: 42, filename: 'test-value' } as unknown;
    expect(() => whatsAppTemplateDocumentParamDetailsRequest.jsonOrThrow(value)).toThrow();
  });
});
