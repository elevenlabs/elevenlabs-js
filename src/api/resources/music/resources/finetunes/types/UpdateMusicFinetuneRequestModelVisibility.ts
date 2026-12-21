import * as core from '../../../../../../core';

export const UpdateMusicFinetuneRequestModelVisibility = {
  Private: 'private',
  Workspace: 'workspace',
} as const;

export type UpdateMusicFinetuneRequestModelVisibility =
  (typeof UpdateMusicFinetuneRequestModelVisibility)[keyof typeof UpdateMusicFinetuneRequestModelVisibility];

export const updateMusicFinetuneRequestModelVisibility: core.serialization.Schema<
  any,
  UpdateMusicFinetuneRequestModelVisibility
> = core.serialization.enum_(['private', 'workspace']);
