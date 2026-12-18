import * as core from '../../core';
import {
  TwilioColdBlindTransferConfigOutputTransferDestination,
  twilioColdBlindTransferConfigOutputTransferDestination,
} from './TwilioColdBlindTransferConfigOutputTransferDestination';
import {
  TwilioColdBlindTransferConfigOutputPostDialDigits,
  twilioColdBlindTransferConfigOutputPostDialDigits,
} from './TwilioColdBlindTransferConfigOutputPostDialDigits';
import {
  TwilioColdBlindTransferConfigOutputType,
  twilioColdBlindTransferConfigOutputType,
} from './TwilioColdBlindTransferConfigOutputType';

export interface TwilioColdBlindTransferConfigOutput {
  transferDestination: TwilioColdBlindTransferConfigOutputTransferDestination;
  /** DTMF digits to send after the call connects (e.g. 'ww1234' for an extension). Static or a dynamic variable reference. Use 'w' for a 0.5s pause. */
  postDialDigits?: TwilioColdBlindTransferConfigOutputPostDialDigits;
  type: 'twilio_cold_blind_transfer';
}
/**
 * zurg schema for the TwilioColdBlindTransferConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const twilioColdBlindTransferConfigOutput: core.serialization.Schema<
  any,
  TwilioColdBlindTransferConfigOutput
> = core.serialization.object({
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => twilioColdBlindTransferConfigOutputTransferDestination),
  ),
  postDialDigits: core.serialization.property(
    'post_dial_digits',
    core.serialization.lazy(() => twilioColdBlindTransferConfigOutputPostDialDigits).optional(),
  ),
}) as unknown as core.serialization.Schema<any, TwilioColdBlindTransferConfigOutput>;
export const twilioColdBlindTransferConfigOutputResponse = twilioColdBlindTransferConfigOutput;
export const twilioColdBlindTransferConfigOutputRequest = twilioColdBlindTransferConfigOutput;
