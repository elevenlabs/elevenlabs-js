import * as core from '../../core';
import {
  ExotelColdBlindTransferConfigInputTransferDestination,
  exotelColdBlindTransferConfigInputTransferDestination,
} from './ExotelColdBlindTransferConfigInputTransferDestination';

export interface ExotelColdBlindTransferConfigInput {
  transferDestination: ExotelColdBlindTransferConfigInputTransferDestination;
}
/**
 * zurg schema for the ExotelColdBlindTransferConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const exotelColdBlindTransferConfigInput: core.serialization.Schema<
  any,
  ExotelColdBlindTransferConfigInput
> = core.serialization.object({
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => exotelColdBlindTransferConfigInputTransferDestination),
  ),
});
export const exotelColdBlindTransferConfigInputResponse = exotelColdBlindTransferConfigInput;
export const exotelColdBlindTransferConfigInputRequest = exotelColdBlindTransferConfigInput;
