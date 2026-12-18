import * as core from '../../core';

export const ProcedureType = {
  FreeForm: 'free_form',
  Deterministic: 'deterministic',
  Folder: 'folder',
} as const;

export type ProcedureType = (typeof ProcedureType)[keyof typeof ProcedureType];

export const procedureType: core.serialization.Schema<any, ProcedureType> =
  core.serialization.enum_(['free_form', 'deterministic', 'folder']);
