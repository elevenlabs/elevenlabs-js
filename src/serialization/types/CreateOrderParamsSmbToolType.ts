import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { createOrderParamsSmbToolType } from '../../api/types/CreateOrderParamsSmbToolType';

export const CreateOrderParamsSmbToolType: core.serialization.Schema<
  CreateOrderParamsSmbToolType.Raw,
  ElevenLabs.CreateOrderParamsSmbToolType
> = createOrderParamsSmbToolType;

export declare namespace CreateOrderParamsSmbToolType {
  export type Raw = 'create_order';
}
