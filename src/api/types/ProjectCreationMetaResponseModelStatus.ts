import * as core from '../../core';

export const ProjectCreationMetaResponseModelStatus = {
  Draft: 'draft',
  Pending: 'pending',
  Creating: 'creating',
  Finished: 'finished',
  Failed: 'failed',
} as const;

export type ProjectCreationMetaResponseModelStatus =
  (typeof ProjectCreationMetaResponseModelStatus)[keyof typeof ProjectCreationMetaResponseModelStatus];

export const projectCreationMetaResponseModelStatus: core.serialization.Schema<
  any,
  ProjectCreationMetaResponseModelStatus
> = core.serialization.enum_(['draft', 'pending', 'creating', 'finished', 'failed']);
