import * as core from '../../core';
import {
  ExotelColdBlindTransferConfigOutputTransferDestination,
  exotelColdBlindTransferConfigOutputTransferDestination,
} from './ExotelColdBlindTransferConfigOutputTransferDestination';
import {
  ExotelColdBlindTransferConfigOutputType,
  exotelColdBlindTransferConfigOutputType,
} from './ExotelColdBlindTransferConfigOutputType';

export interface ExotelColdBlindTransferConfigOutput {
  transferDestination: ExotelColdBlindTransferConfigOutputTransferDestination;
  type: 'exotel_cold_blind_transfer';
}
/**
 * zurg schema for the ExotelColdBlindTransferConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const exotelColdBlindTransferConfigOutput: core.serialization.Schema<
  any,
  ExotelColdBlindTransferConfigOutput
> = core.serialization.object({
  transferDestination: core.serialization.property(
    'transfer_destination',
    core.serialization.lazy(() => exotelColdBlindTransferConfigOutputTransferDestination),
  ),
}) as unknown as core.serialization.Schema<any, ExotelColdBlindTransferConfigOutput>;
export const exotelColdBlindTransferConfigOutputResponse = exotelColdBlindTransferConfigOutput;
export const exotelColdBlindTransferConfigOutputRequest = exotelColdBlindTransferConfigOutput;
