import * as core from '../../core';
import { UserMessageInputItemType, userMessageInputItemType } from './UserMessageInputItemType';
import {
  UserMessageInputItemContentItem,
  userMessageInputItemContentItem,
} from './UserMessageInputItemContentItem';

export interface UserMessageInputItem {
  type: 'user_message';
  /** The parts of the message: at most one text part and up to 5 file parts. */
  content: UserMessageInputItemContentItem[];
}
/**
 * zurg schema for the UserMessageInputItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userMessageInputItem: core.serialization.Schema<any, UserMessageInputItem> =
  core.serialization.object({
    content: core.serialization.list(
      core.serialization.lazy(() => userMessageInputItemContentItem),
    ),
  }) as unknown as core.serialization.Schema<any, UserMessageInputItem>;
export const userMessageInputItemResponse = userMessageInputItem;
export const userMessageInputItemRequest = userMessageInputItem;
