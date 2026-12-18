import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createLocationParamsRequest,
  createLocationParamsResponse,
} from '../../api/types/CreateLocationParams';
import type { CreateLocationParamsSmbToolType } from './CreateLocationParamsSmbToolType';

export const CreateLocationParams: core.serialization.Schema<
  CreateLocationParams.Raw,
  ElevenLabs.CreateLocationParams
> = createLocationParamsResponse;

export declare namespace CreateLocationParams {
  export interface Raw {
    smb_tool_type?: CreateLocationParamsSmbToolType.Raw | null;
  }
}
