import * as core from '../../core';
import { SipTransferOutputType, sipTransferOutputType } from './SipTransferOutputType';
import { SipTransferOutputConfig, sipTransferOutputConfig } from './SipTransferOutputConfig';

export interface SipTransferOutput {
  type: 'sip_trunk';
  config: SipTransferOutputConfig;
}
/**
 * zurg schema for the SipTransferOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipTransferOutput: core.serialization.Schema<any, SipTransferOutput> =
  core.serialization.object({
    config: core.serialization.lazy(() => sipTransferOutputConfig),
  }) as unknown as core.serialization.Schema<any, SipTransferOutput>;
export const sipTransferOutputResponse = sipTransferOutput;
export const sipTransferOutputRequest = sipTransferOutput;
