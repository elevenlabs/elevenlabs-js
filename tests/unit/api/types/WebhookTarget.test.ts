import { describe, it, expect } from '@jest/globals';
import {
  webhookTarget,
  webhookTargetRequest,
  webhookTargetResponse,
} from '../../../../src/api/types/WebhookTarget';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WebhookTarget', () => {
  it('accepts branch: WebhookTargetAll', () => {
    const value = { type: 'all' } as never;
    expect(() =>
      webhookTargetResponse.parseOrThrow(webhookTargetRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: WebhookTargetIds', () => {
    const value = { type: 'ids', ids: ['test-value'] } as never;
    expect(() =>
      webhookTargetResponse.parseOrThrow(webhookTargetRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
