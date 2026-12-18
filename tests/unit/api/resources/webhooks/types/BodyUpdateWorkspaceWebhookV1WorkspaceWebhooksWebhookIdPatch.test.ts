import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch,
  bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchRequest,
  bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchResponse,
} from '../../../../../../src/api/resources/webhooks/types/BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatch', () => {
  it('round-trips fully populated', () => {
    const value = {
      isDisabled: true,
      name: 'test-value',
      retryEnabled: true,
      requestHeaders: { key: 'test-value' },
      events: ['voice_library_removal_notice'],
      logRedactedFields: ['test-value'],
    } as never;
    const wire =
      bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit retryEnabled', () => {
    const value = {
      isDisabled: true,
      name: 'test-value',
      requestHeaders: { key: 'test-value' },
      events: ['voice_library_removal_notice'],
      logRedactedFields: ['test-value'],
    } as never;
    const wire =
      bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestHeaders', () => {
    const value = {
      isDisabled: true,
      name: 'test-value',
      retryEnabled: true,
      events: ['voice_library_removal_notice'],
      logRedactedFields: ['test-value'],
    } as never;
    const wire =
      bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit events', () => {
    const value = {
      isDisabled: true,
      name: 'test-value',
      retryEnabled: true,
      requestHeaders: { key: 'test-value' },
      logRedactedFields: ['test-value'],
    } as never;
    const wire =
      bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit logRedactedFields', () => {
    const value = {
      isDisabled: true,
      name: 'test-value',
      retryEnabled: true,
      requestHeaders: { key: 'test-value' },
      events: ['voice_library_removal_notice'],
    } as never;
    const wire =
      bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      isDisabled: true,
      name: 42,
      retryEnabled: true,
      requestHeaders: { key: 'test-value' },
      events: ['voice_library_removal_notice'],
      logRedactedFields: ['test-value'],
    } as unknown;
    expect(() =>
      bodyUpdateWorkspaceWebhookV1WorkspaceWebhooksWebhookIdPatchRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
