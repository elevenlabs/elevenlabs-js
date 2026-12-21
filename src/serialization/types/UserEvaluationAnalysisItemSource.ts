import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userEvaluationAnalysisItemSource } from '../../api/types/UserEvaluationAnalysisItemSource';

export const UserEvaluationAnalysisItemSource: core.serialization.Schema<
  UserEvaluationAnalysisItemSource.Raw,
  ElevenLabs.UserEvaluationAnalysisItemSource
> = userEvaluationAnalysisItemSource;

export declare namespace UserEvaluationAnalysisItemSource {
  export type Raw = 'user';
}
