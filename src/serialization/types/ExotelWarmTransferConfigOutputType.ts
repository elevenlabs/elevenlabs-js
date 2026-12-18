import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { exotelWarmTransferConfigOutputType } from '../../api/types/ExotelWarmTransferConfigOutputType';

export const ExotelWarmTransferConfigOutputType: core.serialization.Schema<
  ExotelWarmTransferConfigOutputType.Raw,
  ElevenLabs.ExotelWarmTransferConfigOutputType
> = exotelWarmTransferConfigOutputType;

export declare namespace ExotelWarmTransferConfigOutputType {
  export type Raw = 'exotel_warm_transfer';
}
