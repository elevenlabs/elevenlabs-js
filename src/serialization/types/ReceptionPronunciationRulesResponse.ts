import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionPronunciationRulesResponseRequest,
  receptionPronunciationRulesResponseResponse,
} from '../../api/types/ReceptionPronunciationRulesResponse';
import type { ReceptionPronunciationRule } from './ReceptionPronunciationRule';

export const ReceptionPronunciationRulesResponse: core.serialization.Schema<
  ReceptionPronunciationRulesResponse.Raw,
  ElevenLabs.ReceptionPronunciationRulesResponse
> = receptionPronunciationRulesResponseResponse;

export declare namespace ReceptionPronunciationRulesResponse {
  export interface Raw {
    rules?: ReceptionPronunciationRule.Raw[] | null;
  }
}
