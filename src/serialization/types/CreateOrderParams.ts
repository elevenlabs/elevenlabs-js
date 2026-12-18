import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  createOrderParamsRequest,
  createOrderParamsResponse,
} from '../../api/types/CreateOrderParams';
import type { CreateOrderParamsSmbToolType } from './CreateOrderParamsSmbToolType';

export const CreateOrderParams: core.serialization.Schema<
  CreateOrderParams.Raw,
  ElevenLabs.CreateOrderParams
> = createOrderParamsResponse;

export declare namespace CreateOrderParams {
  export interface Raw {
    smb_tool_type?: CreateOrderParamsSmbToolType.Raw | null;
  }
}
