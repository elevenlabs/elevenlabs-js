import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subtitlingStatusRequest,
  subtitlingStatusResponse,
} from '../../api/types/SubtitlingStatus';
import type { SubtitlingStatusMessageType } from './SubtitlingStatusMessageType';

export const SubtitlingStatus: core.serialization.Schema<
  SubtitlingStatus.Raw,
  ElevenLabs.SubtitlingStatus
> = subtitlingStatusResponse as unknown as core.serialization.Schema<
  SubtitlingStatus.Raw,
  ElevenLabs.SubtitlingStatus
>;

export declare namespace SubtitlingStatus {
  export interface Raw {
    message_type: SubtitlingStatusMessageType.Raw;
    status: string;
  }
}
