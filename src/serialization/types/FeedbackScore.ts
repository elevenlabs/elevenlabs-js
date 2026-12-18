import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { feedbackScore } from '../../api/types/FeedbackScore';

export const FeedbackScore: core.serialization.Schema<FeedbackScore.Raw, ElevenLabs.FeedbackScore> =
  feedbackScore;

export declare namespace FeedbackScore {
  export type Raw = 'like' | 'dislike';
}
