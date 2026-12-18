import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userFeedbackScore } from '../../api/types/UserFeedbackScore';

export const UserFeedbackScore: core.serialization.Schema<
  UserFeedbackScore.Raw,
  ElevenLabs.UserFeedbackScore
> = userFeedbackScore;

export declare namespace UserFeedbackScore {
  export type Raw = 'like' | 'dislike';
}
