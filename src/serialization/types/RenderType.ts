import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { renderType } from '../../api/types/RenderType';

export const RenderType: core.serialization.Schema<RenderType.Raw, ElevenLabs.RenderType> =
  renderType;

export declare namespace RenderType {
  export type Raw = 'mp4' | 'aac' | 'mp3' | 'wav' | 'aaf' | 'tracks_zip' | 'clips_zip' | 'zip';
}
