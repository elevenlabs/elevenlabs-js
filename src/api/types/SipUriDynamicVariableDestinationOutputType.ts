import * as core from '../../core';

export const SipUriDynamicVariableDestinationOutputType = {
  SipUriDynamicVariable: 'sip_uri_dynamic_variable',
} as const;

export type SipUriDynamicVariableDestinationOutputType =
  (typeof SipUriDynamicVariableDestinationOutputType)[keyof typeof SipUriDynamicVariableDestinationOutputType];

export const sipUriDynamicVariableDestinationOutputType: core.serialization.Schema<
  any,
  SipUriDynamicVariableDestinationOutputType
> = core.serialization.stringLiteral('sip_uri_dynamic_variable');
