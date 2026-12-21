import * as core from '../../core';
import {
  TwilioWarmConferenceTransferConfigOutputTransferDestination,
  twilioWarmConferenceTransferConfigOutputTransferDestination,
} from './TwilioWarmConferenceTransferConfigOutputTransferDestination';
import {
  TwilioWarmConferenceTransferConfigOutputPostDialDigits,
  twilioWarmConferenceTransferConfigOutputPostDialDigits,
} from './TwilioWarmConferenceTransferConfigOutputPostDialDigits';
import {
  TwilioWarmConferenceTransferConfigOutputType,
  twilioWarmConferenceTransferConfigOutputType,
} from './TwilioWarmConferenceTransferConfigOutputType';

export interface TwilioWarmConferenceTransferConfigOutput {
  transferDestination: TwilioWarmConferenceTransferConfigOutputTransferDestination;
  /** DTMF digits to send after the call connects (e.g. 'ww1234' for an extension). Static or a dynamic variable reference. Use 'w' for a 0.5s pause. */
  postDialDigits?: TwilioWarmConferenceTransferConfigOutputPostDialDigits;
  type: 'twilio_warm_conference_transfer';
}
/**
 * zurg schema for the TwilioWarmConferenceTransferConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const twilioWarmConferenceTransferConfigOutput: core.serialization.Schema<
  any,
  TwilioWarmConferenceTransferConfigOutput
> = core.serialization.object({
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => twilioWarmConferenceTransferConfigOutputTransferDestination),
  ),
  postDialDigits: core.serialization.property(
    'post_dial_digits',
    core.serialization
      .lazy(() => twilioWarmConferenceTransferConfigOutputPostDialDigits)
      .optional(),
  ),
}) as unknown as core.serialization.Schema<any, TwilioWarmConferenceTransferConfigOutput>;
export const twilioWarmConferenceTransferConfigOutputResponse =
  twilioWarmConferenceTransferConfigOutput;
export const twilioWarmConferenceTransferConfigOutputRequest =
  twilioWarmConferenceTransferConfigOutput;
