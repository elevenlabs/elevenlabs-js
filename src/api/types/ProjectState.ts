import * as core from '../../core';

export const ProjectState = {
  Creating: 'creating',
  Default: 'default',
  Converting: 'converting',
  InQueue: 'in_queue',
} as const;

export type ProjectState = (typeof ProjectState)[keyof typeof ProjectState];

export const projectState: core.serialization.Schema<any, ProjectState> = core.serialization.enum_([
  'creating',
  'default',
  'converting',
  'in_queue',
]);
