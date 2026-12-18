import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  cancelOrderParamsRequest,
  cancelOrderParamsResponse,
} from '../../api/types/CancelOrderParams';
import type { CancelOrderParamsSmbToolType } from './CancelOrderParamsSmbToolType';

export const CancelOrderParams: core.serialization.Schema<
  CancelOrderParams.Raw,
  ElevenLabs.CancelOrderParams
> = cancelOrderParamsResponse;

export declare namespace CancelOrderParams {
  export interface Raw {
    smb_tool_type?: CancelOrderParamsSmbToolType.Raw | null;
  }
}
