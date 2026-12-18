import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userMessageInputItemContentItem } from '../../api/types/UserMessageInputItemContentItem';
import type { UserMessageInputItemContentItem } from './UserMessageInputItemContentItem';

export const UserMessageInputItemContent: core.serialization.Schema<
  UserMessageInputItemContent.Raw,
  ElevenLabs.UserMessageInputItemContent
> = core.serialization.list(core.serialization.lazy(() => userMessageInputItemContentItem));

export declare namespace UserMessageInputItemContent {
  export type Raw = UserMessageInputItemContentItem.Raw[];
}
