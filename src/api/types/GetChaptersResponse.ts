import * as core from '../../core';
import { ChapterResponse, chapterResponse } from './ChapterResponse';

export interface GetChaptersResponse {
  chapters: ChapterResponse[];
}
/**
 * zurg schema for the GetChaptersResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getChaptersResponse: core.serialization.Schema<any, GetChaptersResponse> =
  core.serialization.object({
    chapters: core.serialization.list(core.serialization.lazy(() => chapterResponse)),
  });
export const getChaptersResponseResponse = getChaptersResponse;
export const getChaptersResponseRequest = getChaptersResponse;
