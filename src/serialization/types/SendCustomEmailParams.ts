import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sendCustomEmailParamsRequest,
  sendCustomEmailParamsResponse,
} from '../../api/types/SendCustomEmailParams';
import type { SendCustomEmailParamsSmbToolType } from './SendCustomEmailParamsSmbToolType';

export const SendCustomEmailParams: core.serialization.Schema<
  SendCustomEmailParams.Raw,
  ElevenLabs.SendCustomEmailParams
> = sendCustomEmailParamsResponse;

export declare namespace SendCustomEmailParams {
  export interface Raw {
    smb_tool_type?: SendCustomEmailParamsSmbToolType.Raw | null;
  }
}
