import * as core from '../../core';
import { StrippedStr } from './StrippedStr';

/**
 * How the receptionist should say one word (or phrase) on calls.

The rule rewrites only what the receptionist *says* — transcripts, messages
and everything written keep the original spelling.
 */
export interface ReceptionPronunciationRule {
  word: StrippedStr;
  pronunciation: StrippedStr;
}
/**
 * zurg schema for the ReceptionPronunciationRule model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionPronunciationRule: core.serialization.Schema<
  any,
  ReceptionPronunciationRule
> = core.serialization.object({
  word: core.serialization.string(),
  pronunciation: core.serialization.string(),
});
export const receptionPronunciationRuleResponse = receptionPronunciationRule;
export const receptionPronunciationRuleRequest = receptionPronunciationRule;
