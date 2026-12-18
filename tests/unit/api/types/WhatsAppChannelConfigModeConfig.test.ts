import { describe, it, expect } from '@jest/globals';
import {
  whatsAppChannelConfigModeConfig,
  whatsAppChannelConfigModeConfigRequest,
  whatsAppChannelConfigModeConfigResponse,
} from '../../../../src/api/types/WhatsAppChannelConfigModeConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppChannelConfigModeConfig', () => {
  it('accepts branch: WhatsAppVoiceConfig', () => {
    const value = {
      whatsappCallPermissionRequestTemplateName: 'test-value',
      whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
      mode: 'voice',
    } as never;
    expect(() =>
      whatsAppChannelConfigModeConfigResponse.parseOrThrow(
        whatsAppChannelConfigModeConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WhatsAppMessageConfig', () => {
    const value = {
      template: {
        name: 'test-value',
        language: 'test-value',
        components: [{ type: 'test-value', format: 'test-value', text: 'test-value' }],
        category: 'test-value',
      },
      mode: 'message',
    } as never;
    expect(() =>
      whatsAppChannelConfigModeConfigResponse.parseOrThrow(
        whatsAppChannelConfigModeConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
