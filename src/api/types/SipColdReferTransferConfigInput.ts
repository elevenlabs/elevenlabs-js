import * as core from '../../core';
import {
  SipColdReferTransferConfigInputCustomSipHeadersItem,
  sipColdReferTransferConfigInputCustomSipHeadersItem,
} from './SipColdReferTransferConfigInputCustomSipHeadersItem';
import {
  SipColdReferTransferConfigInputTransferDestination,
  sipColdReferTransferConfigInputTransferDestination,
} from './SipColdReferTransferConfigInputTransferDestination';
import { UuiTransferConfig, uuiTransferConfig } from './UuiTransferConfig';

export interface SipColdReferTransferConfigInput {
  /** Custom SIP headers to include when transferring the call. Each header can be either a static value or a dynamic variable reference. */
  customSipHeaders?: SipColdReferTransferConfigInputCustomSipHeadersItem[];
  transferDestination: SipColdReferTransferConfigInputTransferDestination;
  /** User-to-User Information (RFC 7433) attached to the REFER. Carries call context such as CRM identifiers or escalation reason across the transfer boundary. */
  uui?: UuiTransferConfig;
  /** Play a ringing tone on the original call leg while the REFER completes. Disable if the receiving SBC/contact center should not hear it; the caller then hears silence until the transfer completes. */
  playDialtone?: boolean;
}
/**
 * zurg schema for the SipColdReferTransferConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipColdReferTransferConfigInput: core.serialization.Schema<
  any,
  SipColdReferTransferConfigInput
> = core.serialization.object({
  customSipHeaders: core.serialization.property(
    'custom_sip_headers',
    core.serialization
      .list(core.serialization.lazy(() => sipColdReferTransferConfigInputCustomSipHeadersItem))
      .optional(),
  ),
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => sipColdReferTransferConfigInputTransferDestination),
  ),
  uui: core.serialization.lazy(() => uuiTransferConfig).optional(),
  playDialtone: core.serialization.property(
    'play_dialtone',
    core.serialization.boolean().optional(),
  ),
});
export const sipColdReferTransferConfigInputResponse = sipColdReferTransferConfigInput;
export const sipColdReferTransferConfigInputRequest = sipColdReferTransferConfigInput;
