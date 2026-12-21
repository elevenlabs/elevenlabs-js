import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingUnacceptedTermsErrorRequest,
  subtitlingUnacceptedTermsErrorResponse,
} from '../../api/types/SubtitlingUnacceptedTermsError';
import type { SubtitlingUnacceptedTermsErrorMessageType } from './SubtitlingUnacceptedTermsErrorMessageType';

export const SubtitlingUnacceptedTermsError: core.serialization.Schema<
  SubtitlingUnacceptedTermsError.Raw,
  ElevenLabs.SubtitlingUnacceptedTermsError
> = subtitlingUnacceptedTermsErrorResponse as unknown as core.serialization.Schema<
  SubtitlingUnacceptedTermsError.Raw,
  ElevenLabs.SubtitlingUnacceptedTermsError
>;

export declare namespace SubtitlingUnacceptedTermsError {
  export interface Raw {
    message_type: SubtitlingUnacceptedTermsErrorMessageType.Raw;
    error: string;
  }
}
