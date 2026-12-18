import * as core from '../../../../../../core';

export const CreateFinetunesRequestVisibility = {
  Private: 'private',
  Workspace: 'workspace',
} as const;

export type CreateFinetunesRequestVisibility =
  (typeof CreateFinetunesRequestVisibility)[keyof typeof CreateFinetunesRequestVisibility];

export const createFinetunesRequestVisibility: core.serialization.Schema<
  any,
  CreateFinetunesRequestVisibility
> = core.serialization.enum_(['private', 'workspace']);
