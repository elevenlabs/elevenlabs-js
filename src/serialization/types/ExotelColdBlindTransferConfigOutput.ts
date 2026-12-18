import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelColdBlindTransferConfigOutputRequest,
  exotelColdBlindTransferConfigOutputResponse,
} from '../../api/types/ExotelColdBlindTransferConfigOutput';
import type { ExotelColdBlindTransferConfigOutputTransferDestination } from './ExotelColdBlindTransferConfigOutputTransferDestination';
import type { ExotelColdBlindTransferConfigOutputType } from './ExotelColdBlindTransferConfigOutputType';

export const ExotelColdBlindTransferConfigOutput: core.serialization.Schema<
  ExotelColdBlindTransferConfigOutput.Raw,
  ElevenLabs.ExotelColdBlindTransferConfigOutput
> = exotelColdBlindTransferConfigOutputResponse as unknown as core.serialization.Schema<
  ExotelColdBlindTransferConfigOutput.Raw,
  ElevenLabs.ExotelColdBlindTransferConfigOutput
>;

export declare namespace ExotelColdBlindTransferConfigOutput {
  export interface Raw {
    transfer_destination: ExotelColdBlindTransferConfigOutputTransferDestination.Raw;
    type: ExotelColdBlindTransferConfigOutputType.Raw;
  }
}
