import * as core from '../../core';
import { UserFeedbackScore, userFeedbackScore } from './UserFeedbackScore';

export interface UserFeedback {
  score: UserFeedbackScore;
  timeInCallSecs: number;
}
/**
 * zurg schema for the UserFeedback model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userFeedback: core.serialization.Schema<any, UserFeedback> = core.serialization.object(
  {
    score: core.serialization.lazy(() => userFeedbackScore),
    timeInCallSecs: core.serialization.property('time_in_call_secs', core.serialization.number()),
  },
);
export const userFeedbackResponse = userFeedback;
export const userFeedbackRequest = userFeedback;
