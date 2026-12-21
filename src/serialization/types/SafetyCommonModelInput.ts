import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  safetyCommonModelInputRequest,
  safetyCommonModelInputResponse,
} from '../../api/types/SafetyCommonModelInput';
import type { SafetyEvaluation } from './SafetyEvaluation';

export const SafetyCommonModelInput: core.serialization.Schema<
  SafetyCommonModelInput.Raw,
  ElevenLabs.SafetyCommonModelInput
> = safetyCommonModelInputResponse;

export declare namespace SafetyCommonModelInput {
  export interface Raw {
    ivc?: SafetyEvaluation.Raw | null;
    non_ivc?: SafetyEvaluation.Raw | null;
  }
}
