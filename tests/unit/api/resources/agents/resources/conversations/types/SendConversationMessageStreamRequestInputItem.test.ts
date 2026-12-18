import { describe, it, expect } from '@jest/globals';
import {
  sendConversationMessageStreamRequestInputItem,
  sendConversationMessageStreamRequestInputItemRequest,
  sendConversationMessageStreamRequestInputItemResponse,
} from '../../../../../../../../src/api/resources/agents/resources/conversations/types/SendConversationMessageStreamRequestInputItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SendConversationMessageStreamRequestInputItem', () => {
  it('accepts branch: UserMessageInputItem', () => {
    const value = {
      type: 'user_message',
      content: [{ type: 'text', text: 'test-value' }],
    } as never;
    expect(() =>
      sendConversationMessageStreamRequestInputItemResponse.parseOrThrow(
        sendConversationMessageStreamRequestInputItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ClientToolResultItem', () => {
    const value = {
      type: 'client_tool_result',
      toolCallId: 'test-value',
      result: 'test-value',
      isError: true,
      errorType: 'user_rejected',
      files: [
        {
          type: 'file',
          source: {
            type: 'base64',
            filename: 'test-value',
            mediaType: 'image/png',
            data: 'test-value',
          },
        },
      ],
    } as never;
    expect(() =>
      sendConversationMessageStreamRequestInputItemResponse.parseOrThrow(
        sendConversationMessageStreamRequestInputItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ContextualUpdateInputItem', () => {
    const value = {
      type: 'contextual_update',
      text: 'test-value',
      contextId: 'test-value',
      placement: 'in_place',
    } as never;
    expect(() =>
      sendConversationMessageStreamRequestInputItemResponse.parseOrThrow(
        sendConversationMessageStreamRequestInputItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
