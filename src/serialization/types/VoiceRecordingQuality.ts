import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { voiceRecordingQuality } from '../../api/types/VoiceRecordingQuality';

export const VoiceRecordingQuality: core.serialization.Schema<
  VoiceRecordingQuality.Raw,
  ElevenLabs.VoiceRecordingQuality
> = voiceRecordingQuality;

export declare namespace VoiceRecordingQuality {
  export type Raw = 'studio' | 'good' | 'ok' | 'poor' | 'bad';
}
