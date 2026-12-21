import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userMessageInputItemType } from '../../api/types/UserMessageInputItemType';

export const UserMessageInputItemType: core.serialization.Schema<
  UserMessageInputItemType.Raw,
  ElevenLabs.UserMessageInputItemType
> = userMessageInputItemType;

export declare namespace UserMessageInputItemType {
  export type Raw = 'user_message';
}
