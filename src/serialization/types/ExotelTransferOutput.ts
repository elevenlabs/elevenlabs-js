import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelTransferOutputRequest,
  exotelTransferOutputResponse,
} from '../../api/types/ExotelTransferOutput';
import type { ExotelTransferOutputConfig } from './ExotelTransferOutputConfig';
import type { ExotelTransferOutputType } from './ExotelTransferOutputType';

export const ExotelTransferOutput: core.serialization.Schema<
  ExotelTransferOutput.Raw,
  ElevenLabs.ExotelTransferOutput
> = exotelTransferOutputResponse as unknown as core.serialization.Schema<
  ExotelTransferOutput.Raw,
  ElevenLabs.ExotelTransferOutput
>;

export declare namespace ExotelTransferOutput {
  export interface Raw {
    type: ExotelTransferOutputType.Raw;
    config: ExotelTransferOutputConfig.Raw;
  }
}
