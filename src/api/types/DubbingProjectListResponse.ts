import * as core from '../../core';
import { DubbingProjectResponse, dubbingProjectResponse } from './DubbingProjectResponse';

export interface DubbingProjectListResponse {
  /** The page of dubbing projects the caller can access. */
  projects: DubbingProjectResponse[];
  /** Opaque cursor to pass back as `cursor` for the next page, or null when there are no more results. */
  nextCursor?: string;
}
/**
 * zurg schema for the DubbingProjectListResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingProjectListResponse: core.serialization.Schema<
  any,
  DubbingProjectListResponse
> = core.serialization.object({
  projects: core.serialization.list(core.serialization.lazy(() => dubbingProjectResponse)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
});
export const dubbingProjectListResponseResponse = dubbingProjectListResponse;
export const dubbingProjectListResponseRequest = dubbingProjectListResponse;
