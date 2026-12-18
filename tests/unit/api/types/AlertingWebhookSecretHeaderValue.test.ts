import { describe, it, expect } from '@jest/globals';
import {
  alertingWebhookSecretHeaderValue,
  alertingWebhookSecretHeaderValueRequest,
  alertingWebhookSecretHeaderValueResponse,
} from '../../../../src/api/types/AlertingWebhookSecretHeaderValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AlertingWebhookSecretHeaderValue', () => {
  it('round-trips fully populated', () => {
    const value = { encryptedValue: 'test-value', nonce: 'test-value' } as never;
    const wire = alertingWebhookSecretHeaderValueRequest.jsonOrThrow(value);
    const roundTripped = alertingWebhookSecretHeaderValueResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string encryptedValue', () => {
    const value = { encryptedValue: 42, nonce: 'test-value' } as unknown;
    expect(() => alertingWebhookSecretHeaderValueRequest.jsonOrThrow(value)).toThrow();
  });
});
