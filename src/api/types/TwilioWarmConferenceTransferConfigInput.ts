import * as core from '../../core';
import {
  TwilioWarmConferenceTransferConfigInputTransferDestination,
  twilioWarmConferenceTransferConfigInputTransferDestination,
} from './TwilioWarmConferenceTransferConfigInputTransferDestination';
import {
  TwilioWarmConferenceTransferConfigInputPostDialDigits,
  twilioWarmConferenceTransferConfigInputPostDialDigits,
} from './TwilioWarmConferenceTransferConfigInputPostDialDigits';

export interface TwilioWarmConferenceTransferConfigInput {
  transferDestination: TwilioWarmConferenceTransferConfigInputTransferDestination;
  /** DTMF digits to send after the call connects (e.g. 'ww1234' for an extension). Static or a dynamic variable reference. Use 'w' for a 0.5s pause. */
  postDialDigits?: TwilioWarmConferenceTransferConfigInputPostDialDigits;
}
/**
 * zurg schema for the TwilioWarmConferenceTransferConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const twilioWarmConferenceTransferConfigInput: core.serialization.Schema<
  any,
  TwilioWarmConferenceTransferConfigInput
> = core.serialization.object({
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => twilioWarmConferenceTransferConfigInputTransferDestination),
  ),
  postDialDigits: core.serialization.property(
    'post_dial_digits',
    core.serialization.lazy(() => twilioWarmConferenceTransferConfigInputPostDialDigits).optional(),
  ),
});
export const twilioWarmConferenceTransferConfigInputResponse =
  twilioWarmConferenceTransferConfigInput;
export const twilioWarmConferenceTransferConfigInputRequest =
  twilioWarmConferenceTransferConfigInput;
