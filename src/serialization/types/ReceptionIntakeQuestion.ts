import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionIntakeQuestionRequest,
  receptionIntakeQuestionResponse,
} from '../../api/types/ReceptionIntakeQuestion';
import type { IntakeQuestionKind } from './IntakeQuestionKind';
import type { StrippedStr } from '../../api/types/StrippedStr';

export const ReceptionIntakeQuestion: core.serialization.Schema<
  ReceptionIntakeQuestion.Raw,
  ElevenLabs.ReceptionIntakeQuestion
> = receptionIntakeQuestionResponse;

export declare namespace ReceptionIntakeQuestion {
  export interface Raw {
    id?: string | null;
    label: StrippedStr;
    kind?: IntakeQuestionKind.Raw | null;
    options?: StrippedStr[] | null;
    required?: boolean | null;
    is_active?: boolean | null;
  }
}
