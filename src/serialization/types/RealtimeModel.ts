import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { realtimeModel } from '../../api/types/RealtimeModel';

export const RealtimeModel: core.serialization.Schema<RealtimeModel.Raw, ElevenLabs.RealtimeModel> =
  realtimeModel;

export declare namespace RealtimeModel {
  export type Raw = 'eleven_realtime_v1_mini' | 'eleven_realtime_v1_max';
}
