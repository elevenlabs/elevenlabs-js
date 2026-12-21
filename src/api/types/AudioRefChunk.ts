import * as core from '../../core';
import { TimeRange, timeRange } from './TimeRange';

export interface AudioRefChunk {
  /** The ID of the song to source the chunk from. You can find the song ID in the response headers when you generate a song. */
  songId: string;
  range: TimeRange;
}
/**
 * zurg schema for the AudioRefChunk model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioRefChunk: core.serialization.Schema<any, AudioRefChunk> =
  core.serialization.object({
    songId: core.serialization.property('song_id', core.serialization.string()),
    range: core.serialization.lazy(() => timeRange),
  });
export const audioRefChunkResponse = audioRefChunk;
export const audioRefChunkRequest = audioRefChunk;
