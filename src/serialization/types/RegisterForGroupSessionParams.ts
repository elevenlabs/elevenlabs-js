import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  registerForGroupSessionParamsRequest,
  registerForGroupSessionParamsResponse,
} from '../../api/types/RegisterForGroupSessionParams';
import type { RegisterForGroupSessionParamsSmbToolType } from './RegisterForGroupSessionParamsSmbToolType';

export const RegisterForGroupSessionParams: core.serialization.Schema<
  RegisterForGroupSessionParams.Raw,
  ElevenLabs.RegisterForGroupSessionParams
> = registerForGroupSessionParamsResponse;

export declare namespace RegisterForGroupSessionParams {
  export interface Raw {
    smb_tool_type?: RegisterForGroupSessionParamsSmbToolType.Raw | null;
  }
}
