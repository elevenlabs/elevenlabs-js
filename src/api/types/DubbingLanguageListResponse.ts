import * as core from '../../core';
import { DubbingLanguageResponse, dubbingLanguageResponse } from './DubbingLanguageResponse';

export interface DubbingLanguageListResponse {
  /** The page of language targets for the project. */
  languages: DubbingLanguageResponse[];
  /** Opaque cursor to pass back as `cursor` for the next page, or null when there are no more results. */
  nextCursor?: string;
}
/**
 * zurg schema for the DubbingLanguageListResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingLanguageListResponse: core.serialization.Schema<
  any,
  DubbingLanguageListResponse
> = core.serialization.object({
  languages: core.serialization.list(core.serialization.lazy(() => dubbingLanguageResponse)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
});
export const dubbingLanguageListResponseResponse = dubbingLanguageListResponse;
export const dubbingLanguageListResponseRequest = dubbingLanguageListResponse;
