import * as core from '../../core';

export const IntakeQuestionKind = {
  Text: 'text',
  Number: 'number',
  Choice: 'choice',
} as const;

export type IntakeQuestionKind = (typeof IntakeQuestionKind)[keyof typeof IntakeQuestionKind];

export const intakeQuestionKind: core.serialization.Schema<any, IntakeQuestionKind> =
  core.serialization.enum_(['text', 'number', 'choice']);
