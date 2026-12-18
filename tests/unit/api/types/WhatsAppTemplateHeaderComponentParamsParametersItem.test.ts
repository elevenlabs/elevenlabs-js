import { describe, it, expect } from '@jest/globals';
import {
  whatsAppTemplateHeaderComponentParamsParametersItem,
  whatsAppTemplateHeaderComponentParamsParametersItemRequest,
  whatsAppTemplateHeaderComponentParamsParametersItemResponse,
} from '../../../../src/api/types/WhatsAppTemplateHeaderComponentParamsParametersItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppTemplateHeaderComponentParamsParametersItem', () => {
  it('accepts branch: WhatsAppTemplateTextParam', () => {
    const value = { parameterName: 'test-value', type: 'text', text: 'test-value' } as never;
    expect(() =>
      whatsAppTemplateHeaderComponentParamsParametersItemResponse.parseOrThrow(
        whatsAppTemplateHeaderComponentParamsParametersItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WhatsAppTemplateImageParam', () => {
    const value = { image: { link: 'test-value' }, type: 'image' } as never;
    expect(() =>
      whatsAppTemplateHeaderComponentParamsParametersItemResponse.parseOrThrow(
        whatsAppTemplateHeaderComponentParamsParametersItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WhatsAppTemplateDocumentParam', () => {
    const value = {
      document: { link: 'test-value', filename: 'test-value' },
      type: 'document',
    } as never;
    expect(() =>
      whatsAppTemplateHeaderComponentParamsParametersItemResponse.parseOrThrow(
        whatsAppTemplateHeaderComponentParamsParametersItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WhatsAppTemplateLocationParam', () => {
    const value = {
      location: {
        latitude: 'test-value',
        longitude: 'test-value',
        name: 'test-value',
        address: 'test-value',
      },
      type: 'location',
    } as never;
    expect(() =>
      whatsAppTemplateHeaderComponentParamsParametersItemResponse.parseOrThrow(
        whatsAppTemplateHeaderComponentParamsParametersItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
