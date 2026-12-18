import { describe, it, expect } from '@jest/globals';
import {
  campaignResponseChannelConfig,
  campaignResponseChannelConfigRequest,
  campaignResponseChannelConfigResponse,
} from '../../../../src/api/types/CampaignResponseChannelConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CampaignResponseChannelConfig', () => {
  it('accepts branch: PhoneChannelConfigOutput', () => {
    const value = {
      agentPhoneNumberId: 'test-value',
      modeConfig: { ringingTimeoutSecs: 1, twilioCallRecordingEnabled: true },
      channel: 'phone',
    } as never;
    expect(() =>
      campaignResponseChannelConfigResponse.parseOrThrow(
        campaignResponseChannelConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WhatsAppChannelConfig', () => {
    const value = {
      whatsappPhoneNumberId: 'test-value',
      modeConfig: {
        whatsappCallPermissionRequestTemplateName: 'test-value',
        whatsappCallPermissionRequestTemplateLanguageCode: 'test-value',
        mode: 'voice',
      },
      channel: 'whatsapp',
    } as never;
    expect(() =>
      campaignResponseChannelConfigResponse.parseOrThrow(
        campaignResponseChannelConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
