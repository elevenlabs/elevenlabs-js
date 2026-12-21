import * as core from '../../core';
import { PriorityIntent, priorityIntent } from './PriorityIntent';

export interface ReceptionConversationAnalysis {
  title?: string;
  summary?: string;
  /** What the caller wanted, e.g. Book Appointment. */
  intent?: string;
  priority?: PriorityIntent;
  /** As the app's Spam view shows it: the owner's own decision when they made one, else the call analysis', which never counts an emergency or a call that produced a booking, order or quote. */
  isSpam: boolean;
}
/**
 * zurg schema for the ReceptionConversationAnalysis model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionConversationAnalysis: core.serialization.Schema<
  any,
  ReceptionConversationAnalysis
> = core.serialization.object({
  title: core.serialization.string().optional(),
  summary: core.serialization.string().optional(),
  intent: core.serialization.string().optional(),
  priority: core.serialization.lazy(() => priorityIntent).optional(),
  isSpam: core.serialization.property('is_spam', core.serialization.boolean()),
});
export const receptionConversationAnalysisResponse = receptionConversationAnalysis;
export const receptionConversationAnalysisRequest = receptionConversationAnalysis;
