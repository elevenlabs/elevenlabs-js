import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { multimodalMessageTextSourceMedium } from '../../api/types/MultimodalMessageTextSourceMedium';

export const MultimodalMessageTextSourceMedium: core.serialization.Schema<
  MultimodalMessageTextSourceMedium.Raw,
  ElevenLabs.MultimodalMessageTextSourceMedium
> = multimodalMessageTextSourceMedium;

export declare namespace MultimodalMessageTextSourceMedium {
  export type Raw = 'audio' | 'dtmf' | 'text' | 'image' | 'file';
}
