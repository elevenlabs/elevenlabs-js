import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { intakeQuestionKind } from '../../api/types/IntakeQuestionKind';

export const IntakeQuestionKind: core.serialization.Schema<
  IntakeQuestionKind.Raw,
  ElevenLabs.IntakeQuestionKind
> = intakeQuestionKind;

export declare namespace IntakeQuestionKind {
  export type Raw = 'text' | 'number' | 'choice';
}
