import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { feedbackRequest, feedbackResponse } from '../../api/types/Feedback';
import type { FeedbackScore } from './FeedbackScore';
import type { FeedbackType } from './FeedbackType';

export const Feedback: core.serialization.Schema<Feedback.Raw, ElevenLabs.Feedback> =
  feedbackResponse;

export declare namespace Feedback {
  export interface Raw {
    type?: FeedbackType.Raw | null;
    event_id: number;
    score?: FeedbackScore.Raw | null;
  }
}
