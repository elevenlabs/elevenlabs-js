import * as core from '../../core';

export const CustomSipHeaderWithDynamicVariableType = {
  Dynamic: 'dynamic',
} as const;

export type CustomSipHeaderWithDynamicVariableType =
  (typeof CustomSipHeaderWithDynamicVariableType)[keyof typeof CustomSipHeaderWithDynamicVariableType];

export const customSipHeaderWithDynamicVariableType: core.serialization.Schema<
  any,
  CustomSipHeaderWithDynamicVariableType
> = core.serialization.stringLiteral('dynamic');
