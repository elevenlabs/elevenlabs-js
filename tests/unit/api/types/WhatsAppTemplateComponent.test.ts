import { describe, it, expect } from '@jest/globals';
import {
  whatsAppTemplateComponent,
  whatsAppTemplateComponentRequest,
  whatsAppTemplateComponentResponse,
} from '../../../../src/api/types/WhatsAppTemplateComponent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppTemplateComponent', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'test-value',
      format: 'test-value',
      text: 'test-value',
      buttons: [{ type: 'test-value', text: 'test-value', url: 'test-value' }],
    } as never;
    const wire = whatsAppTemplateComponentRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateComponentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit format', () => {
    const value = {
      type: 'test-value',
      text: 'test-value',
      buttons: [{ type: 'test-value', text: 'test-value', url: 'test-value' }],
    } as never;
    const wire = whatsAppTemplateComponentRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateComponentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit text', () => {
    const value = {
      type: 'test-value',
      format: 'test-value',
      buttons: [{ type: 'test-value', text: 'test-value', url: 'test-value' }],
    } as never;
    const wire = whatsAppTemplateComponentRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateComponentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit buttons', () => {
    const value = { type: 'test-value', format: 'test-value', text: 'test-value' } as never;
    const wire = whatsAppTemplateComponentRequest.jsonOrThrow(value);
    const roundTripped = whatsAppTemplateComponentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string type', () => {
    const value = {
      type: 42,
      format: 'test-value',
      text: 'test-value',
      buttons: [{ type: 'test-value', text: 'test-value', url: 'test-value' }],
    } as unknown;
    expect(() => whatsAppTemplateComponentRequest.jsonOrThrow(value)).toThrow();
  });
});
