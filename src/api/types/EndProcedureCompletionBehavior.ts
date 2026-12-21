import * as core from '../../core';

export const EndProcedureCompletionBehavior = {
  Continue: 'continue',
  EndTurn: 'end_turn',
} as const;

export type EndProcedureCompletionBehavior =
  (typeof EndProcedureCompletionBehavior)[keyof typeof EndProcedureCompletionBehavior];

export const endProcedureCompletionBehavior: core.serialization.Schema<
  any,
  EndProcedureCompletionBehavior
> = core.serialization.enum_(['continue', 'end_turn']);
