import * as core from '../../core';

export const AudioNativeProjectSettingsResponseModelStatus = {
  Processing: 'processing',
  Ready: 'ready',
} as const;

export type AudioNativeProjectSettingsResponseModelStatus =
  (typeof AudioNativeProjectSettingsResponseModelStatus)[keyof typeof AudioNativeProjectSettingsResponseModelStatus];

export const audioNativeProjectSettingsResponseModelStatus: core.serialization.Schema<
  any,
  AudioNativeProjectSettingsResponseModelStatus
> = core.serialization.enum_(['processing', 'ready']);
