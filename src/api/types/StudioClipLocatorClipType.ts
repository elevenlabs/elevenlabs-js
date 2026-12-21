import * as core from '../../core';

export const StudioClipLocatorClipType = {
  Video: 'video',
  Image: 'image',
  ExternalAudio: 'external_audio',
  TtsNode: 'tts_node',
} as const;

export type StudioClipLocatorClipType =
  (typeof StudioClipLocatorClipType)[keyof typeof StudioClipLocatorClipType];

export const studioClipLocatorClipType: core.serialization.Schema<any, StudioClipLocatorClipType> =
  core.serialization.enum_(['video', 'image', 'external_audio', 'tts_node']);
