import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  markActivityReadParamsRequest,
  markActivityReadParamsResponse,
} from '../../api/types/MarkActivityReadParams';
import type { MarkActivityReadParamsSmbToolType } from './MarkActivityReadParamsSmbToolType';

export const MarkActivityReadParams: core.serialization.Schema<
  MarkActivityReadParams.Raw,
  ElevenLabs.MarkActivityReadParams
> = markActivityReadParamsResponse;

export declare namespace MarkActivityReadParams {
  export interface Raw {
    smb_tool_type?: MarkActivityReadParamsSmbToolType.Raw | null;
  }
}
