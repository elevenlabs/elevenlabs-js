import * as core from '../../core';
import {
  SipColdConferenceTransferConfigInputCustomSipHeadersItem,
  sipColdConferenceTransferConfigInputCustomSipHeadersItem,
} from './SipColdConferenceTransferConfigInputCustomSipHeadersItem';
import {
  SipColdConferenceTransferConfigInputTransferDestination,
  sipColdConferenceTransferConfigInputTransferDestination,
} from './SipColdConferenceTransferConfigInputTransferDestination';

export interface SipColdConferenceTransferConfigInput {
  /** Custom SIP headers to include when transferring the call. Each header can be either a static value or a dynamic variable reference. */
  customSipHeaders?: SipColdConferenceTransferConfigInputCustomSipHeadersItem[];
  transferDestination: SipColdConferenceTransferConfigInputTransferDestination;
}
/**
 * zurg schema for the SipColdConferenceTransferConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipColdConferenceTransferConfigInput: core.serialization.Schema<
  any,
  SipColdConferenceTransferConfigInput
> = core.serialization.object({
  customSipHeaders: core.serialization.property(
    'custom_sip_headers',
    core.serialization
      .list(core.serialization.lazy(() => sipColdConferenceTransferConfigInputCustomSipHeadersItem))
      .optional(),
  ),
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => sipColdConferenceTransferConfigInputTransferDestination),
  ),
});
export const sipColdConferenceTransferConfigInputResponse = sipColdConferenceTransferConfigInput;
export const sipColdConferenceTransferConfigInputRequest = sipColdConferenceTransferConfigInput;
