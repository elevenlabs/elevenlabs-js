import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ttsConversationalModel } from '../../api/types/TtsConversationalModel';

export const TtsConversationalModel: core.serialization.Schema<
  TtsConversationalModel.Raw,
  ElevenLabs.TtsConversationalModel
> = ttsConversationalModel;

export declare namespace TtsConversationalModel {
  export type Raw =
    | 'eleven_turbo_v2'
    | 'eleven_turbo_v2_5'
    | 'eleven_flash_v2'
    | 'eleven_flash_v2_5'
    | 'eleven_multilingual_v2'
    | 'eleven_v3_conversational'
    | 'eleven_v4'
    | 'eleven_v4_turbo';
}
