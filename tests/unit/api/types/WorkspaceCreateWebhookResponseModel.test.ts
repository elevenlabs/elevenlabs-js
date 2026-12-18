import { describe, it, expect } from '@jest/globals';
import {
  workspaceCreateWebhookResponseModel,
  workspaceCreateWebhookResponseModelRequest,
  workspaceCreateWebhookResponseModelResponse,
} from '../../../../src/api/types/WorkspaceCreateWebhookResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceCreateWebhookResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = { webhookId: 'test-value', webhookSecret: 'test-value' } as never;
    const wire = workspaceCreateWebhookResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceCreateWebhookResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit webhookSecret', () => {
    const value = { webhookId: 'test-value' } as never;
    const wire = workspaceCreateWebhookResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceCreateWebhookResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string webhookId', () => {
    const value = { webhookId: 42, webhookSecret: 'test-value' } as unknown;
    expect(() => workspaceCreateWebhookResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
