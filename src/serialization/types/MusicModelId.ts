import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { musicModelId } from '../../api/types/MusicModelId';

export const MusicModelId: core.serialization.Schema<MusicModelId.Raw, ElevenLabs.MusicModelId> =
  musicModelId;

export declare namespace MusicModelId {
  export type Raw = 'music_v1' | 'music_v2' | 'music_v2_5';
}
