import * as core from '../../core';
import {
  ExotelColdBlindTransferConfigOutput as _ExotelColdBlindTransferConfigOutput,
  exotelColdBlindTransferConfigOutput,
} from './ExotelColdBlindTransferConfigOutput';
import {
  ExotelWarmTransferConfigOutput as _ExotelWarmTransferConfigOutput,
  exotelWarmTransferConfigOutput,
} from './ExotelWarmTransferConfigOutput';

export type ExotelTransferOutputConfig =
  | ExotelTransferOutputConfig.ExotelColdBlindTransfer
  | ExotelTransferOutputConfig.ExotelWarmTransfer;

export namespace ExotelTransferOutputConfig {
  export interface ExotelColdBlindTransfer extends _ExotelColdBlindTransferConfigOutput {
    type: 'exotel_cold_blind_transfer';
  }
  export interface ExotelWarmTransfer extends _ExotelWarmTransferConfigOutput {
    type: 'exotel_warm_transfer';
  }
}

export const exotelTransferOutputConfig: core.serialization.Schema<
  any,
  ExotelTransferOutputConfig
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  exotel_cold_blind_transfer: core.serialization.lazyObject(
    () =>
      exotelColdBlindTransferConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  exotel_warm_transfer: core.serialization.lazyObject(
    () => exotelWarmTransferConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const exotelTransferOutputConfigResponse = exotelTransferOutputConfig;
export const exotelTransferOutputConfigRequest = exotelTransferOutputConfig;
