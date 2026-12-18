import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { exotelTransferOutputType } from '../../api/types/ExotelTransferOutputType';

export const ExotelTransferOutputType: core.serialization.Schema<
  ExotelTransferOutputType.Raw,
  ElevenLabs.ExotelTransferOutputType
> = exotelTransferOutputType;

export declare namespace ExotelTransferOutputType {
  export type Raw = 'exotel';
}
