import * as core from '../../core';
import { SipTransferInputConfig, sipTransferInputConfig } from './SipTransferInputConfig';

export interface SipTransferInput {
  config: SipTransferInputConfig;
}
/**
 * zurg schema for the SipTransferInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipTransferInput: core.serialization.Schema<any, SipTransferInput> =
  core.serialization.object({
    config: core.serialization.lazy(() => sipTransferInputConfig),
  });
export const sipTransferInputResponse = sipTransferInput;
export const sipTransferInputRequest = sipTransferInput;
