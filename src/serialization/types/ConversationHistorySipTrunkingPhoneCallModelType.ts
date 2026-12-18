import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistorySipTrunkingPhoneCallModelType } from '../../api/types/ConversationHistorySipTrunkingPhoneCallModelType';

export const ConversationHistorySipTrunkingPhoneCallModelType: core.serialization.Schema<
  ConversationHistorySipTrunkingPhoneCallModelType.Raw,
  ElevenLabs.ConversationHistorySipTrunkingPhoneCallModelType
> = conversationHistorySipTrunkingPhoneCallModelType;

export declare namespace ConversationHistorySipTrunkingPhoneCallModelType {
  export type Raw = 'sip_trunking';
}
