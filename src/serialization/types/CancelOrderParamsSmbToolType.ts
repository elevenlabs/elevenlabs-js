import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { cancelOrderParamsSmbToolType } from '../../api/types/CancelOrderParamsSmbToolType';

export const CancelOrderParamsSmbToolType: core.serialization.Schema<
  CancelOrderParamsSmbToolType.Raw,
  ElevenLabs.CancelOrderParamsSmbToolType
> = cancelOrderParamsSmbToolType;

export declare namespace CancelOrderParamsSmbToolType {
  export type Raw = 'cancel_order';
}
