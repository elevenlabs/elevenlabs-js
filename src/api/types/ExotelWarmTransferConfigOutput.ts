import * as core from '../../core';
import {
  ExotelWarmTransferConfigOutputTransferDestination,
  exotelWarmTransferConfigOutputTransferDestination,
} from './ExotelWarmTransferConfigOutputTransferDestination';
import {
  ExotelWarmTransferConfigOutputType,
  exotelWarmTransferConfigOutputType,
} from './ExotelWarmTransferConfigOutputType';

export interface ExotelWarmTransferConfigOutput {
  transferDestination: ExotelWarmTransferConfigOutputTransferDestination;
  type: 'exotel_warm_transfer';
}
/**
 * zurg schema for the ExotelWarmTransferConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const exotelWarmTransferConfigOutput: core.serialization.Schema<
  any,
  ExotelWarmTransferConfigOutput
> = core.serialization.object({
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => exotelWarmTransferConfigOutputTransferDestination),
  ),
}) as unknown as core.serialization.Schema<any, ExotelWarmTransferConfigOutput>;
export const exotelWarmTransferConfigOutputResponse = exotelWarmTransferConfigOutput;
export const exotelWarmTransferConfigOutputRequest = exotelWarmTransferConfigOutput;
