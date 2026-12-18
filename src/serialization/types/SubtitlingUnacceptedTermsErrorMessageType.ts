import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingUnacceptedTermsErrorMessageType } from '../../api/types/SubtitlingUnacceptedTermsErrorMessageType';

export const SubtitlingUnacceptedTermsErrorMessageType: core.serialization.Schema<
  SubtitlingUnacceptedTermsErrorMessageType.Raw,
  ElevenLabs.SubtitlingUnacceptedTermsErrorMessageType
> = subtitlingUnacceptedTermsErrorMessageType;

export declare namespace SubtitlingUnacceptedTermsErrorMessageType {
  export type Raw = 'unaccepted_terms';
}
