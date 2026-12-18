import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { subtitlingRealtimeEagerness } from '../../../../api/resources/v1SubtitlingRealtime/types/SubtitlingRealtimeEagerness';

export const SubtitlingRealtimeEagerness: core.serialization.Schema<
  SubtitlingRealtimeEagerness.Raw,
  ElevenLabs.subtitling.SubtitlingRealtimeEagerness
> = subtitlingRealtimeEagerness;

export declare namespace SubtitlingRealtimeEagerness {
  export type Raw = 'low' | 'medium' | 'high';
}
