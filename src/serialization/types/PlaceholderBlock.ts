import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  placeholderBlockRequest,
  placeholderBlockResponse,
} from '../../api/types/PlaceholderBlock';

export const PlaceholderBlock: core.serialization.Schema<
  PlaceholderBlock.Raw,
  ElevenLabs.PlaceholderBlock
> = placeholderBlockResponse;

export declare namespace PlaceholderBlock {
  export interface Raw {
    key: string;
  }
}
