import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getConversationDetailsParamsRequest,
  getConversationDetailsParamsResponse,
} from '../../api/types/GetConversationDetailsParams';
import type { GetConversationDetailsParamsSmbToolType } from './GetConversationDetailsParamsSmbToolType';

export const GetConversationDetailsParams: core.serialization.Schema<
  GetConversationDetailsParams.Raw,
  ElevenLabs.GetConversationDetailsParams
> = getConversationDetailsParamsResponse;

export declare namespace GetConversationDetailsParams {
  export interface Raw {
    smb_tool_type?: GetConversationDetailsParamsSmbToolType.Raw | null;
  }
}
