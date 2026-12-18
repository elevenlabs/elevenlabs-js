import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userMessageRequest, userMessageResponse } from '../../api/types/UserMessage';
import type { UserMessageSourceMedium } from './UserMessageSourceMedium';
import type { UserMessageType } from './UserMessageType';

export const UserMessage: core.serialization.Schema<UserMessage.Raw, ElevenLabs.UserMessage> =
  userMessageResponse;

export declare namespace UserMessage {
  export interface Raw {
    id?: string | null;
    type?: UserMessageType.Raw | null;
    text?: string | null;
    user_identifier?: string | null;
    source_medium?: UserMessageSourceMedium.Raw | null;
  }
}
