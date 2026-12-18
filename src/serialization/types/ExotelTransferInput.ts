import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelTransferInputRequest,
  exotelTransferInputResponse,
} from '../../api/types/ExotelTransferInput';
import type { ExotelTransferInputConfig } from './ExotelTransferInputConfig';

export const ExotelTransferInput: core.serialization.Schema<
  ExotelTransferInput.Raw,
  ElevenLabs.ExotelTransferInput
> = exotelTransferInputResponse;

export declare namespace ExotelTransferInput {
  export interface Raw {
    config: ExotelTransferInputConfig.Raw;
  }
}
