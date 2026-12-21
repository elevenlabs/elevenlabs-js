import * as core from '../../core';
import {
  SubtitlingPartialSubtitleMessageType,
  subtitlingPartialSubtitleMessageType,
} from './SubtitlingPartialSubtitleMessageType';

/**
 * The cue still being filled. Each one replaces the previous message with the same
`cue_index` and only adds text at the end, though line breaks may move as the cue
fills. A cue gets zero or more of these before its `committed_subtitle`, so it can
arrive already committed.
 */
export interface SubtitlingPartialSubtitle {
  messageType: 'partial_subtitle';
  /** The cue's position in the session, counting from 0. */
  cueIndex: number;
  /** The cue's text, one entry per line. */
  lines: string[];
  /** When to show the cue, in milliseconds since the session_started message. It doesn't change after the cue's first message. */
  startMs: number;
}
/**
 * zurg schema for the SubtitlingPartialSubtitle model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subtitlingPartialSubtitle: core.serialization.Schema<any, SubtitlingPartialSubtitle> =
  core.serialization.object({
    cueIndex: core.serialization.property('cue_index', core.serialization.number()),
    lines: core.serialization.list(core.serialization.string()),
    startMs: core.serialization.property('start_ms', core.serialization.number()),
  }) as unknown as core.serialization.Schema<any, SubtitlingPartialSubtitle>;
export const subtitlingPartialSubtitleResponse = subtitlingPartialSubtitle;
export const subtitlingPartialSubtitleRequest = subtitlingPartialSubtitle;
