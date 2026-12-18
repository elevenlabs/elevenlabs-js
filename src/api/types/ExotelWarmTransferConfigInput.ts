import * as core from '../../core';
import {
  ExotelWarmTransferConfigInputTransferDestination,
  exotelWarmTransferConfigInputTransferDestination,
} from './ExotelWarmTransferConfigInputTransferDestination';

export interface ExotelWarmTransferConfigInput {
  transferDestination: ExotelWarmTransferConfigInputTransferDestination;
}
/**
 * zurg schema for the ExotelWarmTransferConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const exotelWarmTransferConfigInput: core.serialization.Schema<
  any,
  ExotelWarmTransferConfigInput
> = core.serialization.object({
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => exotelWarmTransferConfigInputTransferDestination),
  ),
});
export const exotelWarmTransferConfigInputResponse = exotelWarmTransferConfigInput;
export const exotelWarmTransferConfigInputRequest = exotelWarmTransferConfigInput;
