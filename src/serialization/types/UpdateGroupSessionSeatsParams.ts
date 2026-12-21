import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  updateGroupSessionSeatsParamsRequest,
  updateGroupSessionSeatsParamsResponse,
} from '../../api/types/UpdateGroupSessionSeatsParams';
import type { UpdateGroupSessionSeatsParamsSmbToolType } from './UpdateGroupSessionSeatsParamsSmbToolType';

export const UpdateGroupSessionSeatsParams: core.serialization.Schema<
  UpdateGroupSessionSeatsParams.Raw,
  ElevenLabs.UpdateGroupSessionSeatsParams
> = updateGroupSessionSeatsParamsResponse;

export declare namespace UpdateGroupSessionSeatsParams {
  export interface Raw {
    smb_tool_type?: UpdateGroupSessionSeatsParamsSmbToolType.Raw | null;
  }
}
