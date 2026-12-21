import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingTranscriberErrorMessageType } from '../../api/types/SubtitlingTranscriberErrorMessageType';

export const SubtitlingTranscriberErrorMessageType: core.serialization.Schema<
  SubtitlingTranscriberErrorMessageType.Raw,
  ElevenLabs.SubtitlingTranscriberErrorMessageType
> = subtitlingTranscriberErrorMessageType;

export declare namespace SubtitlingTranscriberErrorMessageType {
  export type Raw = 'transcriber_error';
}
