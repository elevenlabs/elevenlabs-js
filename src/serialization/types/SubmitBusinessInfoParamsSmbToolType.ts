import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { submitBusinessInfoParamsSmbToolType } from '../../api/types/SubmitBusinessInfoParamsSmbToolType';

export const SubmitBusinessInfoParamsSmbToolType: core.serialization.Schema<
  SubmitBusinessInfoParamsSmbToolType.Raw,
  ElevenLabs.SubmitBusinessInfoParamsSmbToolType
> = submitBusinessInfoParamsSmbToolType;

export declare namespace SubmitBusinessInfoParamsSmbToolType {
  export type Raw = 'submit_business_info';
}
