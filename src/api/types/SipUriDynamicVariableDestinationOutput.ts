import * as core from '../../core';
import {
  SipUriDynamicVariableDestinationOutputType,
  sipUriDynamicVariableDestinationOutputType,
} from './SipUriDynamicVariableDestinationOutputType';

export interface SipUriDynamicVariableDestinationOutput {
  /** Phone number, SIP URI, or the dynamic variable name that resolves to one. */
  destination: string;
  type: 'sip_uri_dynamic_variable';
}
/**
 * zurg schema for the SipUriDynamicVariableDestinationOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipUriDynamicVariableDestinationOutput: core.serialization.Schema<
  any,
  SipUriDynamicVariableDestinationOutput
> = core.serialization.object({
  destination: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, SipUriDynamicVariableDestinationOutput>;
export const sipUriDynamicVariableDestinationOutputResponse =
  sipUriDynamicVariableDestinationOutput;
export const sipUriDynamicVariableDestinationOutputRequest = sipUriDynamicVariableDestinationOutput;
