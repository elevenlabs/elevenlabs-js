import * as core from '../../core';
import {
  ReceptionPronunciationRule,
  receptionPronunciationRule,
} from './ReceptionPronunciationRule';

/**
 * The workspace's pronunciation rules, shared by every receptionist and the assistant.
 */
export interface ReceptionPronunciationRulesResponse {
  /** The full list of pronunciation rules; sending it replaces the stored list. */
  rules?: ReceptionPronunciationRule[];
}
/**
 * zurg schema for the ReceptionPronunciationRulesResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionPronunciationRulesResponse: core.serialization.Schema<
  any,
  ReceptionPronunciationRulesResponse
> = core.serialization.object({
  rules: core.serialization
    .list(core.serialization.lazy(() => receptionPronunciationRule))
    .optional(),
});
export const receptionPronunciationRulesResponseResponse = receptionPronunciationRulesResponse;
export const receptionPronunciationRulesResponseRequest = receptionPronunciationRulesResponse;
