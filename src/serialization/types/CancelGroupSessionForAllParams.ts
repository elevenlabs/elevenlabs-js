import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  cancelGroupSessionForAllParamsRequest,
  cancelGroupSessionForAllParamsResponse,
} from '../../api/types/CancelGroupSessionForAllParams';
import type { CancelGroupSessionForAllParamsSmbToolType } from './CancelGroupSessionForAllParamsSmbToolType';

export const CancelGroupSessionForAllParams: core.serialization.Schema<
  CancelGroupSessionForAllParams.Raw,
  ElevenLabs.CancelGroupSessionForAllParams
> = cancelGroupSessionForAllParamsResponse;

export declare namespace CancelGroupSessionForAllParams {
  export interface Raw {
    smb_tool_type?: CancelGroupSessionForAllParamsSmbToolType.Raw | null;
  }
}
