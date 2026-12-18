import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelColdBlindTransferConfigInputRequest,
  exotelColdBlindTransferConfigInputResponse,
} from '../../api/types/ExotelColdBlindTransferConfigInput';
import type { ExotelColdBlindTransferConfigInputTransferDestination } from './ExotelColdBlindTransferConfigInputTransferDestination';

export const ExotelColdBlindTransferConfigInput: core.serialization.Schema<
  ExotelColdBlindTransferConfigInput.Raw,
  ElevenLabs.ExotelColdBlindTransferConfigInput
> = exotelColdBlindTransferConfigInputResponse;

export declare namespace ExotelColdBlindTransferConfigInput {
  export interface Raw {
    transfer_destination: ExotelColdBlindTransferConfigInputTransferDestination.Raw;
  }
}
