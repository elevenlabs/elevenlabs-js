import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelTransferOutputConfigRequest,
  exotelTransferOutputConfigResponse,
} from '../../api/types/ExotelTransferOutputConfig';
import type { ExotelColdBlindTransferConfigOutput as _ExotelColdBlindTransferConfigOutput } from './ExotelColdBlindTransferConfigOutput';
import type { ExotelWarmTransferConfigOutput as _ExotelWarmTransferConfigOutput } from './ExotelWarmTransferConfigOutput';

export const ExotelTransferOutputConfig: core.serialization.Schema<
  ExotelTransferOutputConfig.Raw,
  ElevenLabs.ExotelTransferOutputConfig
> = exotelTransferOutputConfigResponse;

export declare namespace ExotelTransferOutputConfig {
  export type Raw =
    | ExotelTransferOutputConfig.ExotelColdBlindTransfer
    | ExotelTransferOutputConfig.ExotelWarmTransfer;

  export interface ExotelColdBlindTransfer extends _ExotelColdBlindTransferConfigOutput.Raw {
    type: 'exotel_cold_blind_transfer';
  }
  export interface ExotelWarmTransfer extends _ExotelWarmTransferConfigOutput.Raw {
    type: 'exotel_warm_transfer';
  }
}
