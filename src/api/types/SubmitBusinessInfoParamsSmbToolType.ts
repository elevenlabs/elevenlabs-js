import * as core from '../../core';

export const SubmitBusinessInfoParamsSmbToolType = {
  SubmitBusinessInfo: 'submit_business_info',
} as const;

export type SubmitBusinessInfoParamsSmbToolType =
  (typeof SubmitBusinessInfoParamsSmbToolType)[keyof typeof SubmitBusinessInfoParamsSmbToolType];

export const submitBusinessInfoParamsSmbToolType: core.serialization.Schema<
  any,
  SubmitBusinessInfoParamsSmbToolType
> = core.serialization.stringLiteral('submit_business_info');
