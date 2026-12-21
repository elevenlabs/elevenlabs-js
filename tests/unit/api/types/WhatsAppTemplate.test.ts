import { describe, it, expect } from '@jest/globals';
import {
  whatsAppTemplate,
  whatsAppTemplateRequest,
  whatsAppTemplateResponse,
} from '../../../../src/api/types/WhatsAppTemplate';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppTemplate', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      language: 'test-value',
      parameterFormat: 'POSITIONAL',
      components: [
        {
          type: 'test-value',
          format: 'test-value',
          text: 'test-value',
          buttons: [{ type: 'test-value', text: 'test-value', url: 'test-value' }],
        },
      ],
      category: 'test-value',
    } as never;
    const wire = whatsAppTemplateRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parameterFormat', () => {
    const value = {
      name: 'test-value',
      language: 'test-value',
      components: [
        {
          type: 'test-value',
          format: 'test-value',
          text: 'test-value',
          buttons: [{ type: 'test-value', text: 'test-value', url: 'test-value' }],
        },
      ],
      category: 'test-value',
    } as never;
    const wire = whatsAppTemplateRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit category', () => {
    const value = {
      name: 'test-value',
      language: 'test-value',
      parameterFormat: 'POSITIONAL',
      components: [
        {
          type: 'test-value',
          format: 'test-value',
          text: 'test-value',
          buttons: [{ type: 'test-value', text: 'test-value', url: 'test-value' }],
        },
      ],
    } as never;
    const wire = whatsAppTemplateRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      language: 'test-value',
      parameterFormat: 'POSITIONAL',
      components: [
        {
          type: 'test-value',
          format: 'test-value',
          text: 'test-value',
          buttons: [{ type: 'test-value', text: 'test-value', url: 'test-value' }],
        },
      ],
      category: 'test-value',
    } as unknown;
    expect(() => whatsAppTemplateRequest.jsonOrThrow(value)).toThrow();
  });
});
