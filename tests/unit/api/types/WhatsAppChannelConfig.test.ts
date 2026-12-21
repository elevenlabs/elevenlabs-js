import { describe, it, expect } from '@jest/globals';
import {
  whatsAppChannelConfig,
  whatsAppChannelConfigRequest,
  whatsAppChannelConfigResponse,
} from '../../../../src/api/types/WhatsAppChannelConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppChannelConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      whatsappPhoneNumberId: 'test-value',
      modeConfig: {
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
        mode: 'voice',
      },
    } as never;
    const wire = whatsAppChannelConfigRequest.jsonOrThrow(value);
    const roundTripped = whatsAppChannelConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string whatsappPhoneNumberId', () => {
    const value = {
      whatsappPhoneNumberId: 42,
      modeConfig: {
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
        mode: 'voice',
      },
    } as unknown;
    expect(() => whatsAppChannelConfigRequest.jsonOrThrow(value)).toThrow();
  });
});
