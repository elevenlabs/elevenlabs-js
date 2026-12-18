import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost,
  bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostRequest,
  bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostResponse,
} from '../../../../../../src/api/resources/webhooks/types/BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateWorkspaceWebhookV1WorkspaceWebhooksPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      settings: {
        authType: 'hmac',
        name: 'test-value',
        webhookUrl: 'test-value',
        requestHeaders: { key: 'test-value' },
        logRedactedFields: ['test-value'],
      },
    } as never;
    const wire = bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateWorkspaceWebhookV1WorkspaceWebhooksPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
