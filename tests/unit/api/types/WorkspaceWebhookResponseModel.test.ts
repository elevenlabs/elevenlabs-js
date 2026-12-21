import { describe, it, expect } from '@jest/globals';
import {
  workspaceWebhookResponseModel,
  workspaceWebhookResponseModelRequest,
  workspaceWebhookResponseModelResponse,
} from '../../../../src/api/types/WorkspaceWebhookResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceWebhookResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      webhookId: 'test-value',
      webhookUrl: 'test-value',
      isDisabled: true,
      isAutoDisabled: true,
      createdAtUnix: 1,
      authType: 'hmac',
      usage: [{ usageType: 'ConvAI Agent Settings' }],
      events: ['voice_library_removal_notice'],
      mostRecentFailureErrorCode: 1,
      mostRecentFailureTimestamp: 1,
    } as never;
    const wire = workspaceWebhookResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceWebhookResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit usage', () => {
    const value = {
      name: 'test-value',
      webhookId: 'test-value',
      webhookUrl: 'test-value',
      isDisabled: true,
      isAutoDisabled: true,
      createdAtUnix: 1,
      authType: 'hmac',
      events: ['voice_library_removal_notice'],
      mostRecentFailureErrorCode: 1,
      mostRecentFailureTimestamp: 1,
    } as never;
    const wire = workspaceWebhookResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceWebhookResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit events', () => {
    const value = {
      name: 'test-value',
      webhookId: 'test-value',
      webhookUrl: 'test-value',
      isDisabled: true,
      isAutoDisabled: true,
      createdAtUnix: 1,
      authType: 'hmac',
      usage: [{ usageType: 'ConvAI Agent Settings' }],
      mostRecentFailureErrorCode: 1,
      mostRecentFailureTimestamp: 1,
    } as never;
    const wire = workspaceWebhookResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceWebhookResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mostRecentFailureErrorCode', () => {
    const value = {
      name: 'test-value',
      webhookId: 'test-value',
      webhookUrl: 'test-value',
      isDisabled: true,
      isAutoDisabled: true,
      createdAtUnix: 1,
      authType: 'hmac',
      usage: [{ usageType: 'ConvAI Agent Settings' }],
      events: ['voice_library_removal_notice'],
      mostRecentFailureTimestamp: 1,
    } as never;
    const wire = workspaceWebhookResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceWebhookResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mostRecentFailureTimestamp', () => {
    const value = {
      name: 'test-value',
      webhookId: 'test-value',
      webhookUrl: 'test-value',
      isDisabled: true,
      isAutoDisabled: true,
      createdAtUnix: 1,
      authType: 'hmac',
      usage: [{ usageType: 'ConvAI Agent Settings' }],
      events: ['voice_library_removal_notice'],
      mostRecentFailureErrorCode: 1,
    } as never;
    const wire = workspaceWebhookResponseModelRequest.jsonOrThrow(value);
    const roundTripped = workspaceWebhookResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      webhookId: 'test-value',
      webhookUrl: 'test-value',
      isDisabled: true,
      isAutoDisabled: true,
      createdAtUnix: 1,
      authType: 'hmac',
      usage: [{ usageType: 'ConvAI Agent Settings' }],
      events: ['voice_library_removal_notice'],
      mostRecentFailureErrorCode: 1,
      mostRecentFailureTimestamp: 1,
    } as unknown;
    expect(() => workspaceWebhookResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
