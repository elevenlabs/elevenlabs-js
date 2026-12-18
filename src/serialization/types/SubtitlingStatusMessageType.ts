import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingStatusMessageType } from '../../api/types/SubtitlingStatusMessageType';

export const SubtitlingStatusMessageType: core.serialization.Schema<
  SubtitlingStatusMessageType.Raw,
  ElevenLabs.SubtitlingStatusMessageType
> = subtitlingStatusMessageType;

export declare namespace SubtitlingStatusMessageType {
  export type Raw = 'status';
}
