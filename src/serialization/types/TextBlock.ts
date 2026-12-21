import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { textBlockRequest, textBlockResponse } from '../../api/types/TextBlock';

export const TextBlock: core.serialization.Schema<TextBlock.Raw, ElevenLabs.TextBlock> =
  textBlockResponse;

export declare namespace TextBlock {
  export interface Raw {
    value: string;
  }
}
