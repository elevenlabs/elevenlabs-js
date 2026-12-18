import { describe, it, expect } from '@jest/globals';
import {
  alertingSettingsNotifiersItem,
  alertingSettingsNotifiersItemRequest,
  alertingSettingsNotifiersItemResponse,
} from '../../../../src/api/types/AlertingSettingsNotifiersItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AlertingSettingsNotifiersItem', () => {
  it('accepts branch: AlertingWebhookNotifier', () => {
    const value = { webhookId: 'test-value', type: 'webhook' } as never;
    expect(() =>
      alertingSettingsNotifiersItemResponse.parseOrThrow(
        alertingSettingsNotifiersItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: AlertingIntegrationNotifier', () => {
    const value = {
      integrationType: 'pagerduty',
      connectionId: 'test-value',
      channelId: 'test-value',
      type: 'integration',
    } as never;
    expect(() =>
      alertingSettingsNotifiersItemResponse.parseOrThrow(
        alertingSettingsNotifiersItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
