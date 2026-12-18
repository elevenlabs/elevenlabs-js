import * as core from '../../core';
import { ResourceAccessInfo, resourceAccessInfo } from './ResourceAccessInfo';

export interface SpeechEngineSummaryResponse {
  /** The speech engine resource ID */
  speechEngineId: string;
  /** Human-readable name for the speech engine */
  name: string;
  /** Voice ID assigned to this speech engine */
  voiceId: string;
  /** Creation time in Unix seconds */
  createdAtUnixSecs: number;
  /** Last update time in Unix seconds */
  updatedAtUnixSecs: number;
  /** Arbitrary tags for categorization and filtering */
  tags: string[];
  accessInfo: ResourceAccessInfo;
}
/**
 * zurg schema for the SpeechEngineSummaryResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const speechEngineSummaryResponse: core.serialization.Schema<
  any,
  SpeechEngineSummaryResponse
> = core.serialization.object({
  speechEngineId: core.serialization.property('speech_engine_id', core.serialization.string()),
  name: core.serialization.string(),
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  updatedAtUnixSecs: core.serialization.property(
    'updated_at_unix_secs',
    core.serialization.number(),
  ),
  tags: core.serialization.list(core.serialization.string()),
  accessInfo: core.serialization.property(
    'access_info',
    core.serialization.lazy(() => resourceAccessInfo),
  ),
});
export const speechEngineSummaryResponseResponse = speechEngineSummaryResponse;
export const speechEngineSummaryResponseRequest = speechEngineSummaryResponse;
