import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { exotelColdBlindTransferConfigOutputType } from '../../api/types/ExotelColdBlindTransferConfigOutputType';

export const ExotelColdBlindTransferConfigOutputType: core.serialization.Schema<
  ExotelColdBlindTransferConfigOutputType.Raw,
  ElevenLabs.ExotelColdBlindTransferConfigOutputType
> = exotelColdBlindTransferConfigOutputType;

export declare namespace ExotelColdBlindTransferConfigOutputType {
  export type Raw = 'exotel_cold_blind_transfer';
}
