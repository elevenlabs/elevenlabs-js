import * as core from '../../core';
import {
  TwilioColdBlindTransferConfigInputTransferDestination,
  twilioColdBlindTransferConfigInputTransferDestination,
} from './TwilioColdBlindTransferConfigInputTransferDestination';
import {
  TwilioColdBlindTransferConfigInputPostDialDigits,
  twilioColdBlindTransferConfigInputPostDialDigits,
} from './TwilioColdBlindTransferConfigInputPostDialDigits';

export interface TwilioColdBlindTransferConfigInput {
  transferDestination: TwilioColdBlindTransferConfigInputTransferDestination;
  /** DTMF digits to send after the call connects (e.g. 'ww1234' for an extension). Static or a dynamic variable reference. Use 'w' for a 0.5s pause. */
  postDialDigits?: TwilioColdBlindTransferConfigInputPostDialDigits;
}
/**
 * zurg schema for the TwilioColdBlindTransferConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const twilioColdBlindTransferConfigInput: core.serialization.Schema<
  any,
  TwilioColdBlindTransferConfigInput
> = core.serialization.object({
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => twilioColdBlindTransferConfigInputTransferDestination),
  ),
  postDialDigits: core.serialization.property(
    'post_dial_digits',
    core.serialization.lazy(() => twilioColdBlindTransferConfigInputPostDialDigits).optional(),
  ),
});
export const twilioColdBlindTransferConfigInputResponse = twilioColdBlindTransferConfigInput;
export const twilioColdBlindTransferConfigInputRequest = twilioColdBlindTransferConfigInput;
