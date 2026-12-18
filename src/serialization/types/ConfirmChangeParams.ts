import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  confirmChangeParamsRequest,
  confirmChangeParamsResponse,
} from '../../api/types/ConfirmChangeParams';
import type { ConfirmChangeParamsSmbToolType } from './ConfirmChangeParamsSmbToolType';

export const ConfirmChangeParams: core.serialization.Schema<
  ConfirmChangeParams.Raw,
  ElevenLabs.ConfirmChangeParams
> = confirmChangeParamsResponse;

export declare namespace ConfirmChangeParams {
  export interface Raw {
    smb_tool_type?: ConfirmChangeParamsSmbToolType.Raw | null;
  }
}
