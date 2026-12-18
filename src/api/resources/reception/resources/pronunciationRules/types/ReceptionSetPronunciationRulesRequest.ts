import * as core from '../../../../../../core';
import {
  ReceptionPronunciationRule,
  receptionPronunciationRule,
} from '../../../../../types/ReceptionPronunciationRule';
import { ReceptionSetPronunciationRulesRequest } from '../client/requests/ReceptionSetPronunciationRulesRequest';

/**
 * Request model for replacing the workspace's pronunciation rules.
 */
export type { ReceptionSetPronunciationRulesRequest };
/**
 * zurg schema for the ReceptionSetPronunciationRulesRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionSetPronunciationRulesRequest = core.serialization.object({
  rules: core.serialization.list(core.serialization.lazy(() => receptionPronunciationRule)),
});
export const receptionSetPronunciationRulesRequestResponse = receptionSetPronunciationRulesRequest;
export const receptionSetPronunciationRulesRequestRequest = receptionSetPronunciationRulesRequest;
