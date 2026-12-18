import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionPronunciationRuleRequest,
  receptionPronunciationRuleResponse,
} from '../../api/types/ReceptionPronunciationRule';
import type { StrippedStr } from '../../api/types/StrippedStr';

export const ReceptionPronunciationRule: core.serialization.Schema<
  ReceptionPronunciationRule.Raw,
  ElevenLabs.ReceptionPronunciationRule
> = receptionPronunciationRuleResponse;

export declare namespace ReceptionPronunciationRule {
  export interface Raw {
    word: StrippedStr;
    pronunciation: StrippedStr;
  }
}
