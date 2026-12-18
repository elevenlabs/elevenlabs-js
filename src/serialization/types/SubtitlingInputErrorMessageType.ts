import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingInputErrorMessageType } from '../../api/types/SubtitlingInputErrorMessageType';

export const SubtitlingInputErrorMessageType: core.serialization.Schema<
  SubtitlingInputErrorMessageType.Raw,
  ElevenLabs.SubtitlingInputErrorMessageType
> = subtitlingInputErrorMessageType;

export declare namespace SubtitlingInputErrorMessageType {
  export type Raw = 'input_error';
}
