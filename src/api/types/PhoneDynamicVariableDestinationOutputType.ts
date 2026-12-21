import * as core from '../../core';

export const PhoneDynamicVariableDestinationOutputType = {
  PhoneDynamicVariable: 'phone_dynamic_variable',
} as const;

export type PhoneDynamicVariableDestinationOutputType =
  (typeof PhoneDynamicVariableDestinationOutputType)[keyof typeof PhoneDynamicVariableDestinationOutputType];

export const phoneDynamicVariableDestinationOutputType: core.serialization.Schema<
  any,
  PhoneDynamicVariableDestinationOutputType
> = core.serialization.stringLiteral('phone_dynamic_variable');
