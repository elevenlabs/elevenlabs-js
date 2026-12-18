import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  deleteGroupSessionParamsRequest,
  deleteGroupSessionParamsResponse,
} from '../../api/types/DeleteGroupSessionParams';
import type { DeleteGroupSessionParamsSmbToolType } from './DeleteGroupSessionParamsSmbToolType';

export const DeleteGroupSessionParams: core.serialization.Schema<
  DeleteGroupSessionParams.Raw,
  ElevenLabs.DeleteGroupSessionParams
> = deleteGroupSessionParamsResponse;

export declare namespace DeleteGroupSessionParams {
  export interface Raw {
    smb_tool_type?: DeleteGroupSessionParamsSmbToolType.Raw | null;
  }
}
