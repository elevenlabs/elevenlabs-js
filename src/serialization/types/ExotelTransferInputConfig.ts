import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelTransferInputConfigRequest,
  exotelTransferInputConfigResponse,
} from '../../api/types/ExotelTransferInputConfig';
import type { ExotelColdBlindTransferConfigInput as _ExotelColdBlindTransferConfigInput } from './ExotelColdBlindTransferConfigInput';
import type { ExotelWarmTransferConfigInput as _ExotelWarmTransferConfigInput } from './ExotelWarmTransferConfigInput';

export const ExotelTransferInputConfig: core.serialization.Schema<
  ExotelTransferInputConfig.Raw,
  ElevenLabs.ExotelTransferInputConfig
> = exotelTransferInputConfigResponse;

export declare namespace ExotelTransferInputConfig {
  export type Raw =
    | ExotelTransferInputConfig.ExotelColdBlindTransfer
    | ExotelTransferInputConfig.ExotelWarmTransfer;

  export interface ExotelColdBlindTransfer extends _ExotelColdBlindTransferConfigInput.Raw {
    type: 'exotel_cold_blind_transfer';
  }
  export interface ExotelWarmTransfer extends _ExotelWarmTransferConfigInput.Raw {
    type: 'exotel_warm_transfer';
  }
}
