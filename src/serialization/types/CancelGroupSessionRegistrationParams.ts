import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  cancelGroupSessionRegistrationParamsRequest,
  cancelGroupSessionRegistrationParamsResponse,
} from '../../api/types/CancelGroupSessionRegistrationParams';
import type { CancelGroupSessionRegistrationParamsSmbToolType } from './CancelGroupSessionRegistrationParamsSmbToolType';

export const CancelGroupSessionRegistrationParams: core.serialization.Schema<
  CancelGroupSessionRegistrationParams.Raw,
  ElevenLabs.CancelGroupSessionRegistrationParams
> = cancelGroupSessionRegistrationParamsResponse;

export declare namespace CancelGroupSessionRegistrationParams {
  export interface Raw {
    smb_tool_type?: CancelGroupSessionRegistrationParamsSmbToolType.Raw | null;
  }
}
