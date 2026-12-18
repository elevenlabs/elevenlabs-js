import { describe, it, expect } from '@jest/globals';
import {
  webhookHmacSettings,
  webhookHmacSettingsRequest,
  webhookHmacSettingsResponse,
} from '../../../../src/api/types/WebhookHmacSettings';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WebhookHmacSettings', () => {
  it('round-trips fully populated', () => {
    const value = {
      authType: 'hmac',
      name: 'test-value',
      webhookUrl: 'test-value',
      requestHeaders: { key: 'test-value' },
      logRedactedFields: ['test-value'],
    } as never;
    const wire = webhookHmacSettingsRequest.jsonOrThrow(value);
    const roundTripped = webhookHmacSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestHeaders', () => {
    const value = {
      authType: 'hmac',
      name: 'test-value',
      webhookUrl: 'test-value',
      logRedactedFields: ['test-value'],
    } as never;
    const wire = webhookHmacSettingsRequest.jsonOrThrow(value);
    const roundTripped = webhookHmacSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit logRedactedFields', () => {
    const value = {
      authType: 'hmac',
      name: 'test-value',
      webhookUrl: 'test-value',
      requestHeaders: { key: 'test-value' },
    } as never;
    const wire = webhookHmacSettingsRequest.jsonOrThrow(value);
    const roundTripped = webhookHmacSettingsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      authType: 'hmac',
      name: 42,
      webhookUrl: 'test-value',
      requestHeaders: { key: 'test-value' },
      logRedactedFields: ['test-value'],
    } as unknown;
    expect(() => webhookHmacSettingsRequest.jsonOrThrow(value)).toThrow();
  });
});
