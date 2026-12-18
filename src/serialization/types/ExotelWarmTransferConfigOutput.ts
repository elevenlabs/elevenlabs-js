import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelWarmTransferConfigOutputRequest,
  exotelWarmTransferConfigOutputResponse,
} from '../../api/types/ExotelWarmTransferConfigOutput';
import type { ExotelWarmTransferConfigOutputTransferDestination } from './ExotelWarmTransferConfigOutputTransferDestination';
import type { ExotelWarmTransferConfigOutputType } from './ExotelWarmTransferConfigOutputType';

export const ExotelWarmTransferConfigOutput: core.serialization.Schema<
  ExotelWarmTransferConfigOutput.Raw,
  ElevenLabs.ExotelWarmTransferConfigOutput
> = exotelWarmTransferConfigOutputResponse as unknown as core.serialization.Schema<
  ExotelWarmTransferConfigOutput.Raw,
  ElevenLabs.ExotelWarmTransferConfigOutput
>;

export declare namespace ExotelWarmTransferConfigOutput {
  export interface Raw {
    transfer_destination: ExotelWarmTransferConfigOutputTransferDestination.Raw;
    type: ExotelWarmTransferConfigOutputType.Raw;
  }
}
