import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelWarmTransferConfigInputRequest,
  exotelWarmTransferConfigInputResponse,
} from '../../api/types/ExotelWarmTransferConfigInput';
import type { ExotelWarmTransferConfigInputTransferDestination } from './ExotelWarmTransferConfigInputTransferDestination';

export const ExotelWarmTransferConfigInput: core.serialization.Schema<
  ExotelWarmTransferConfigInput.Raw,
  ElevenLabs.ExotelWarmTransferConfigInput
> = exotelWarmTransferConfigInputResponse;

export declare namespace ExotelWarmTransferConfigInput {
  export interface Raw {
    transfer_destination: ExotelWarmTransferConfigInputTransferDestination.Raw;
  }
}
