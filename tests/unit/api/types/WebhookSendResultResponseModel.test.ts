import { describe, it, expect } from '@jest/globals';
import {
  webhookSendResultResponseModel,
  webhookSendResultResponseModelRequest,
  webhookSendResultResponseModelResponse,
} from '../../../../src/api/types/WebhookSendResultResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WebhookSendResultResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      deliveryId: 'test-value',
      outcome: 'delivered',
      responseCode: 1,
      latencyMs: 1,
      responseContentType: 'test-value',
      responseBodyBytes: 1,
      failureOrigin: 'test-value',
    } as never;
    const wire = webhookSendResultResponseModelRequest.jsonOrThrow(value);
    const roundTripped = webhookSendResultResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string deliveryId', () => {
    const value = {
      deliveryId: 42,
      outcome: 'delivered',
      responseCode: 1,
      latencyMs: 1,
      responseContentType: 'test-value',
      responseBodyBytes: 1,
      failureOrigin: 'test-value',
    } as unknown;
    expect(() => webhookSendResultResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
