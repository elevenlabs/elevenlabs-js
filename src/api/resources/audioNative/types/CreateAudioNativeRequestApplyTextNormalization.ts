import * as core from '../../../../core';

export const CreateAudioNativeRequestApplyTextNormalization = {
  Auto: 'auto',
  On: 'on',
  Off: 'off',
  ApplyEnglish: 'apply_english',
} as const;

export type CreateAudioNativeRequestApplyTextNormalization =
  (typeof CreateAudioNativeRequestApplyTextNormalization)[keyof typeof CreateAudioNativeRequestApplyTextNormalization];

export const createAudioNativeRequestApplyTextNormalization: core.serialization.Schema<
  any,
  CreateAudioNativeRequestApplyTextNormalization
> = core.serialization.enum_(['auto', 'on', 'off', 'apply_english']);
