import { describe, it, expect } from '@jest/globals';
import {
  asyncConversationMetadataPlatformMetadata,
  asyncConversationMetadataPlatformMetadataRequest,
  asyncConversationMetadataPlatformMetadataResponse,
} from '../../../../src/api/types/AsyncConversationMetadataPlatformMetadata';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AsyncConversationMetadataPlatformMetadata', () => {
  it('accepts branch: PlainPlatformMetadata', () => {
    const value = {
      threadId: 'test-value',
      workspaceId: 'test-value',
      conversationInitiationSource: 'plain_integration',
    } as never;
    expect(() =>
      asyncConversationMetadataPlatformMetadataResponse.parseOrThrow(
        asyncConversationMetadataPlatformMetadataRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ZendeskPlatformMetadata', () => {
    const value = {
      ticketId: 'test-value',
      conversationInitiationSource: 'zendesk_integration',
    } as never;
    expect(() =>
      asyncConversationMetadataPlatformMetadataResponse.parseOrThrow(
        asyncConversationMetadataPlatformMetadataRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SlackPlatformMetadata', () => {
    const value = {
      channelId: 'test-value',
      threadTs: 'test-value',
      slackUserId: 'test-value',
      teamId: 'test-value',
      triggerMessageTs: 'test-value',
      channelType: 'test-value',
      conversationInitiationSource: 'slack_integration',
    } as never;
    expect(() =>
      asyncConversationMetadataPlatformMetadataResponse.parseOrThrow(
        asyncConversationMetadataPlatformMetadataRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
