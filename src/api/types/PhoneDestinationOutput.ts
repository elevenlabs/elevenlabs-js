import * as core from '../../core';
import {
  PhoneDestinationOutputType,
  phoneDestinationOutputType,
} from './PhoneDestinationOutputType';

export interface PhoneDestinationOutput {
  /** Phone number, SIP URI, or the dynamic variable name that resolves to one. */
  destination: string;
  type: 'phone';
}
/**
 * zurg schema for the PhoneDestinationOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const phoneDestinationOutput: core.serialization.Schema<any, PhoneDestinationOutput> =
  core.serialization.object({
    destination: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, PhoneDestinationOutput>;
export const phoneDestinationOutputResponse = phoneDestinationOutput;
export const phoneDestinationOutputRequest = phoneDestinationOutput;
