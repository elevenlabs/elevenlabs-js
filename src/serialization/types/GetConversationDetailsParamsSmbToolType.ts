import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { getConversationDetailsParamsSmbToolType } from '../../api/types/GetConversationDetailsParamsSmbToolType';

export const GetConversationDetailsParamsSmbToolType: core.serialization.Schema<
  GetConversationDetailsParamsSmbToolType.Raw,
  ElevenLabs.GetConversationDetailsParamsSmbToolType
> = getConversationDetailsParamsSmbToolType;

export declare namespace GetConversationDetailsParamsSmbToolType {
  export type Raw = 'get_conversation_details';
}
