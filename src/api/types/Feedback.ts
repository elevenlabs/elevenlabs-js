import * as core from '../../core';
import { FeedbackType, feedbackType } from './FeedbackType';
import { FeedbackScore, feedbackScore } from './FeedbackScore';

export interface Feedback {
  type?: FeedbackType;
  /** ID of the agent response event being rated. */
  eventId: number;
  /** Feedback score for the referenced agent response. Null clears any previously submitted feedback for the event. */
  score?: FeedbackScore;
}
/**
 * zurg schema for the Feedback model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const feedback: core.serialization.Schema<any, Feedback> = core.serialization.object({
  type: core.serialization.lazy(() => feedbackType).optional(),
  eventId: core.serialization.property('event_id', core.serialization.number()),
  score: core.serialization.lazy(() => feedbackScore).optional(),
});
export const feedbackResponse = feedback;
export const feedbackRequest = feedback;
