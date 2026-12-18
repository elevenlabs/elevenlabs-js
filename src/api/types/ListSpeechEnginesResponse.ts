import * as core from '../../core';
import {
  SpeechEngineSummaryResponse,
  speechEngineSummaryResponse,
} from './SpeechEngineSummaryResponse';

export interface ListSpeechEnginesResponse {
  /** The speech engines matching the query */
  speechEngines: SpeechEngineSummaryResponse[];
  /** Cursor for fetching the next page */
  nextCursor?: string;
  /** Whether there are more results */
  hasMore: boolean;
}
/**
 * zurg schema for the ListSpeechEnginesResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const listSpeechEnginesResponse: core.serialization.Schema<any, ListSpeechEnginesResponse> =
  core.serialization.object({
    speechEngines: core.serialization.property(
      'speech_engines',
      core.serialization.list(core.serialization.lazy(() => speechEngineSummaryResponse)),
    ),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean()),
  });
export const listSpeechEnginesResponseResponse = listSpeechEnginesResponse;
export const listSpeechEnginesResponseRequest = listSpeechEnginesResponse;
