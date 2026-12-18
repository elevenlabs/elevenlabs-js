import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  userMessageInputItemRequest,
  userMessageInputItemResponse,
} from '../../api/types/UserMessageInputItem';
import type { UserMessageInputItemContentItem } from './UserMessageInputItemContentItem';
import type { UserMessageInputItemType } from './UserMessageInputItemType';

export const UserMessageInputItem: core.serialization.Schema<
  UserMessageInputItem.Raw,
  ElevenLabs.UserMessageInputItem
> = userMessageInputItemResponse as unknown as core.serialization.Schema<
  UserMessageInputItem.Raw,
  ElevenLabs.UserMessageInputItem
>;

export declare namespace UserMessageInputItem {
  export interface Raw {
    type: UserMessageInputItemType.Raw;
    content: UserMessageInputItemContentItem.Raw[];
  }
}
