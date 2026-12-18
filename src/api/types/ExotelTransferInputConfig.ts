import * as core from '../../core';
import {
  ExotelColdBlindTransferConfigInput as _ExotelColdBlindTransferConfigInput,
  exotelColdBlindTransferConfigInput,
} from './ExotelColdBlindTransferConfigInput';
import {
  ExotelWarmTransferConfigInput as _ExotelWarmTransferConfigInput,
  exotelWarmTransferConfigInput,
} from './ExotelWarmTransferConfigInput';

export type ExotelTransferInputConfig =
  | ExotelTransferInputConfig.ExotelColdBlindTransfer
  | ExotelTransferInputConfig.ExotelWarmTransfer;

export namespace ExotelTransferInputConfig {
  export interface ExotelColdBlindTransfer extends _ExotelColdBlindTransferConfigInput {
    type: 'exotel_cold_blind_transfer';
  }
  export interface ExotelWarmTransfer extends _ExotelWarmTransferConfigInput {
    type: 'exotel_warm_transfer';
  }
}

export const exotelTransferInputConfig: core.serialization.Schema<any, ExotelTransferInputConfig> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    exotel_cold_blind_transfer: core.serialization.lazyObject(
      () =>
        exotelColdBlindTransferConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    exotel_warm_transfer: core.serialization.lazyObject(
      () => exotelWarmTransferConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const exotelTransferInputConfigResponse = exotelTransferInputConfig;
export const exotelTransferInputConfigRequest = exotelTransferInputConfig;
