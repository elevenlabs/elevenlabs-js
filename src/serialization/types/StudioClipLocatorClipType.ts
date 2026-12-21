import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { studioClipLocatorClipType } from '../../api/types/StudioClipLocatorClipType';

export const StudioClipLocatorClipType: core.serialization.Schema<
  StudioClipLocatorClipType.Raw,
  ElevenLabs.StudioClipLocatorClipType
> = studioClipLocatorClipType;

export declare namespace StudioClipLocatorClipType {
  export type Raw = 'video' | 'image' | 'external_audio' | 'tts_node';
}
