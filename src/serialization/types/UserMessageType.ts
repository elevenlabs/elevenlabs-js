import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userMessageType } from '../../api/types/UserMessageType';

export const UserMessageType: core.serialization.Schema<
  UserMessageType.Raw,
  ElevenLabs.UserMessageType
> = userMessageType;

export declare namespace UserMessageType {
  export type Raw = 'user_message';
}
