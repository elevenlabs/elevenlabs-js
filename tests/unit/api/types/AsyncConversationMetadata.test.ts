import { describe, it, expect } from '@jest/globals';
import {
  asyncConversationMetadata,
  asyncConversationMetadataRequest,
  asyncConversationMetadataResponse,
} from '../../../../src/api/types/AsyncConversationMetadata';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AsyncConversationMetadata', () => {
  it('round-trips fully populated', () => {
    const value = {
      deliveryStatus: 'pending',
      deliveryTimestamp: 1,
      deliveryError: 'test-value',
      externalSystem: 'test-value',
      externalId: 'test-value',
      externalLink: 'test-value',
      retryCount: 1,
      lastRetryTimestamp: 1,
      lastProcessedExternalMessageId: 'test-value',
      integrationTriggerId: 'test-value',
      platformMetadata: {
        threadId: 'test-value',
        workspaceId: 'test-value',
        conversationInitiationSource: 'plain_integration',
      },
    } as never;
    const wire = asyncConversationMetadataRequest.jsonOrThrow(value);
    const roundTripped = asyncConversationMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deliveryError', () => {
    const value = {
      deliveryStatus: 'pending',
      deliveryTimestamp: 1,
      externalSystem: 'test-value',
      externalId: 'test-value',
      externalLink: 'test-value',
      retryCount: 1,
      lastRetryTimestamp: 1,
      lastProcessedExternalMessageId: 'test-value',
      integrationTriggerId: 'test-value',
      platformMetadata: {
        threadId: 'test-value',
        workspaceId: 'test-value',
        conversationInitiationSource: 'plain_integration',
      },
    } as never;
    const wire = asyncConversationMetadataRequest.jsonOrThrow(value);
    const roundTripped = asyncConversationMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit externalLink', () => {
    const value = {
      deliveryStatus: 'pending',
      deliveryTimestamp: 1,
      deliveryError: 'test-value',
      externalSystem: 'test-value',
      externalId: 'test-value',
      retryCount: 1,
      lastRetryTimestamp: 1,
      lastProcessedExternalMessageId: 'test-value',
      integrationTriggerId: 'test-value',
      platformMetadata: {
        threadId: 'test-value',
        workspaceId: 'test-value',
        conversationInitiationSource: 'plain_integration',
      },
    } as never;
    const wire = asyncConversationMetadataRequest.jsonOrThrow(value);
    const roundTripped = asyncConversationMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit retryCount', () => {
    const value = {
      deliveryStatus: 'pending',
      deliveryTimestamp: 1,
      deliveryError: 'test-value',
      externalSystem: 'test-value',
      externalId: 'test-value',
      externalLink: 'test-value',
      lastRetryTimestamp: 1,
      lastProcessedExternalMessageId: 'test-value',
      integrationTriggerId: 'test-value',
      platformMetadata: {
        threadId: 'test-value',
        workspaceId: 'test-value',
        conversationInitiationSource: 'plain_integration',
      },
    } as never;
    const wire = asyncConversationMetadataRequest.jsonOrThrow(value);
    const roundTripped = asyncConversationMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit lastRetryTimestamp', () => {
    const value = {
      deliveryStatus: 'pending',
      deliveryTimestamp: 1,
      deliveryError: 'test-value',
      externalSystem: 'test-value',
      externalId: 'test-value',
      externalLink: 'test-value',
      retryCount: 1,
      lastProcessedExternalMessageId: 'test-value',
      integrationTriggerId: 'test-value',
      platformMetadata: {
        threadId: 'test-value',
        workspaceId: 'test-value',
        conversationInitiationSource: 'plain_integration',
      },
    } as never;
    const wire = asyncConversationMetadataRequest.jsonOrThrow(value);
    const roundTripped = asyncConversationMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit lastProcessedExternalMessageId', () => {
    const value = {
      deliveryStatus: 'pending',
      deliveryTimestamp: 1,
      deliveryError: 'test-value',
      externalSystem: 'test-value',
      externalId: 'test-value',
      externalLink: 'test-value',
      retryCount: 1,
      lastRetryTimestamp: 1,
      integrationTriggerId: 'test-value',
      platformMetadata: {
        threadId: 'test-value',
        workspaceId: 'test-value',
        conversationInitiationSource: 'plain_integration',
      },
    } as never;
    const wire = asyncConversationMetadataRequest.jsonOrThrow(value);
    const roundTripped = asyncConversationMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit integrationTriggerId', () => {
    const value = {
      deliveryStatus: 'pending',
      deliveryTimestamp: 1,
      deliveryError: 'test-value',
      externalSystem: 'test-value',
      externalId: 'test-value',
      externalLink: 'test-value',
      retryCount: 1,
      lastRetryTimestamp: 1,
      lastProcessedExternalMessageId: 'test-value',
      platformMetadata: {
        threadId: 'test-value',
        workspaceId: 'test-value',
        conversationInitiationSource: 'plain_integration',
      },
    } as never;
    const wire = asyncConversationMetadataRequest.jsonOrThrow(value);
    const roundTripped = asyncConversationMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit platformMetadata', () => {
    const value = {
      deliveryStatus: 'pending',
      deliveryTimestamp: 1,
      deliveryError: 'test-value',
      externalSystem: 'test-value',
      externalId: 'test-value',
      externalLink: 'test-value',
      retryCount: 1,
      lastRetryTimestamp: 1,
      lastProcessedExternalMessageId: 'test-value',
      integrationTriggerId: 'test-value',
    } as never;
    const wire = asyncConversationMetadataRequest.jsonOrThrow(value);
    const roundTripped = asyncConversationMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric deliveryTimestamp', () => {
    const value = {
      deliveryStatus: 'pending',
      deliveryTimestamp: 'not-a-number',
      deliveryError: 'test-value',
      externalSystem: 'test-value',
      externalId: 'test-value',
      externalLink: 'test-value',
      retryCount: 1,
      lastRetryTimestamp: 1,
      lastProcessedExternalMessageId: 'test-value',
      integrationTriggerId: 'test-value',
      platformMetadata: {
        threadId: 'test-value',
        workspaceId: 'test-value',
        conversationInitiationSource: 'plain_integration',
      },
    } as unknown;
    expect(() => asyncConversationMetadataRequest.jsonOrThrow(value)).toThrow();
  });
});
