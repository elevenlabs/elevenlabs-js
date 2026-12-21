import * as core from '../../core';
import {
  SipColdReferTransferConfigOutputCustomSipHeadersItem,
  sipColdReferTransferConfigOutputCustomSipHeadersItem,
} from './SipColdReferTransferConfigOutputCustomSipHeadersItem';
import {
  SipColdReferTransferConfigOutputTransferDestination,
  sipColdReferTransferConfigOutputTransferDestination,
} from './SipColdReferTransferConfigOutputTransferDestination';
import {
  SipColdReferTransferConfigOutputType,
  sipColdReferTransferConfigOutputType,
} from './SipColdReferTransferConfigOutputType';
import { UuiTransferConfig, uuiTransferConfig } from './UuiTransferConfig';

export interface SipColdReferTransferConfigOutput {
  /** Custom SIP headers to include when transferring the call. Each header can be either a static value or a dynamic variable reference. */
  customSipHeaders: SipColdReferTransferConfigOutputCustomSipHeadersItem[];
  transferDestination: SipColdReferTransferConfigOutputTransferDestination;
  type: 'sip_cold_refer_transfer';
  /** User-to-User Information (RFC 7433) attached to the REFER. Carries call context such as CRM identifiers or escalation reason across the transfer boundary. */
  uui?: UuiTransferConfig;
  /** Play a ringing tone on the original call leg while the REFER completes. Disable if the receiving SBC/contact center should not hear it; the caller then hears silence until the transfer completes. */
  playDialtone: boolean;
}
/**
 * zurg schema for the SipColdReferTransferConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipColdReferTransferConfigOutput: core.serialization.Schema<
  any,
  SipColdReferTransferConfigOutput
> = core.serialization.object({
  customSipHeaders: core.serialization.property(
    'custom_sip_headers',
    core.serialization.list(
      core.serialization.lazy(() => sipColdReferTransferConfigOutputCustomSipHeadersItem),
    ),
  ),
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => sipColdReferTransferConfigOutputTransferDestination),
  ),
  uui: core.serialization.lazy(() => uuiTransferConfig).optional(),
  playDialtone: core.serialization.property('play_dialtone', core.serialization.boolean()),
}) as unknown as core.serialization.Schema<any, SipColdReferTransferConfigOutput>;
export const sipColdReferTransferConfigOutputResponse = sipColdReferTransferConfigOutput;
export const sipColdReferTransferConfigOutputRequest = sipColdReferTransferConfigOutput;
