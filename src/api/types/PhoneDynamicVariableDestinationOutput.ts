import * as core from '../../core';
import {
  PhoneDynamicVariableDestinationOutputType,
  phoneDynamicVariableDestinationOutputType,
} from './PhoneDynamicVariableDestinationOutputType';

export interface PhoneDynamicVariableDestinationOutput {
  /** Phone number, SIP URI, or the dynamic variable name that resolves to one. */
  destination: string;
  type: 'phone_dynamic_variable';
}
/**
 * zurg schema for the PhoneDynamicVariableDestinationOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const phoneDynamicVariableDestinationOutput: core.serialization.Schema<
  any,
  PhoneDynamicVariableDestinationOutput
> = core.serialization.object({
  destination: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, PhoneDynamicVariableDestinationOutput>;
export const phoneDynamicVariableDestinationOutputResponse = phoneDynamicVariableDestinationOutput;
export const phoneDynamicVariableDestinationOutputRequest = phoneDynamicVariableDestinationOutput;
