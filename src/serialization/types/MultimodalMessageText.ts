import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  multimodalMessageTextRequest,
  multimodalMessageTextResponse,
} from '../../api/types/MultimodalMessageText';
import type { MultimodalMessageTextSourceMedium } from './MultimodalMessageTextSourceMedium';
import type { MultimodalMessageTextType } from './MultimodalMessageTextType';

export const MultimodalMessageText: core.serialization.Schema<
  MultimodalMessageText.Raw,
  ElevenLabs.MultimodalMessageText
> = multimodalMessageTextResponse;

export declare namespace MultimodalMessageText {
  export interface Raw {
    id?: string | null;
    type?: MultimodalMessageTextType.Raw | null;
    text?: string | null;
    user_identifier?: string | null;
    source_medium?: MultimodalMessageTextSourceMedium.Raw | null;
  }
}
