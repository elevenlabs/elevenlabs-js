import * as core from '../../core';
import {
  SipColdConferenceTransferConfigOutputCustomSipHeadersItem,
  sipColdConferenceTransferConfigOutputCustomSipHeadersItem,
} from './SipColdConferenceTransferConfigOutputCustomSipHeadersItem';
import {
  SipColdConferenceTransferConfigOutputTransferDestination,
  sipColdConferenceTransferConfigOutputTransferDestination,
} from './SipColdConferenceTransferConfigOutputTransferDestination';
import {
  SipColdConferenceTransferConfigOutputType,
  sipColdConferenceTransferConfigOutputType,
} from './SipColdConferenceTransferConfigOutputType';

export interface SipColdConferenceTransferConfigOutput {
  /** Custom SIP headers to include when transferring the call. Each header can be either a static value or a dynamic variable reference. */
  customSipHeaders: SipColdConferenceTransferConfigOutputCustomSipHeadersItem[];
  transferDestination: SipColdConferenceTransferConfigOutputTransferDestination;
  type: 'sip_cold_conference_transfer';
}
/**
 * zurg schema for the SipColdConferenceTransferConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipColdConferenceTransferConfigOutput: core.serialization.Schema<
  any,
  SipColdConferenceTransferConfigOutput
> = core.serialization.object({
  customSipHeaders: core.serialization.property(
    'custom_sip_headers',
    core.serialization.list(
      core.serialization.lazy(() => sipColdConferenceTransferConfigOutputCustomSipHeadersItem),
    ),
  ),
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => sipColdConferenceTransferConfigOutputTransferDestination),
  ),
}) as unknown as core.serialization.Schema<any, SipColdConferenceTransferConfigOutput>;
export const sipColdConferenceTransferConfigOutputResponse = sipColdConferenceTransferConfigOutput;
export const sipColdConferenceTransferConfigOutputRequest = sipColdConferenceTransferConfigOutput;
