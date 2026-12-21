import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTranslationRequest,
  dubbingTranslationResponse,
} from '../../api/types/DubbingTranslation';
import type { DubbingTranslationMessageType } from './DubbingTranslationMessageType';

export const DubbingTranslation: core.serialization.Schema<
  DubbingTranslation.Raw,
  ElevenLabs.DubbingTranslation
> = dubbingTranslationResponse as unknown as core.serialization.Schema<
  DubbingTranslation.Raw,
  ElevenLabs.DubbingTranslation
>;

export declare namespace DubbingTranslation {
  export interface Raw {
    message_type: DubbingTranslationMessageType.Raw;
    text: string;
    segment_id: string;
    start_s: number;
    end_s: number;
    speaker_id: string;
  }
}
