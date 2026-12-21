import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionSetPronunciationRulesRequestRequest,
  receptionSetPronunciationRulesRequestResponse,
} from '../../../../../../api/resources/reception/resources/pronunciationRules/types/ReceptionSetPronunciationRulesRequest';
import type { ReceptionPronunciationRule } from '../../../../../types/ReceptionPronunciationRule';

export const ReceptionSetPronunciationRulesRequest: core.serialization.Schema<
  ReceptionSetPronunciationRulesRequest.Raw,
  ElevenLabs.reception.pronunciationRules.ReceptionSetPronunciationRulesRequest
> = receptionSetPronunciationRulesRequestResponse as unknown as core.serialization.Schema<
  ReceptionSetPronunciationRulesRequest.Raw,
  ElevenLabs.reception.pronunciationRules.ReceptionSetPronunciationRulesRequest
>;

export declare namespace ReceptionSetPronunciationRulesRequest {
  export interface Raw {
    rules: ReceptionPronunciationRule.Raw[];
  }
}
