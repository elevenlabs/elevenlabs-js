import * as core from '../../core';

export interface FinalAudioForTurnMulti {
  /** Signals the end of audio for a turn. Emitted after each explicit flush, new_turn/voice-switch boundary, and on connection close. All of the turn's audio, including any bytes buffered by streaming codecs (MP3, Opus, etc.), is delivered before this marker. */
  isFinalAudioForTurn?: boolean;
  /** Identifies which context this response belongs to. Only set on the multi-context endpoint; omitted (None) on the single-context endpoint. */
  contextId?: string;
}
/**
 * zurg schema for the FinalAudioForTurnMulti model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const finalAudioForTurnMulti: core.serialization.Schema<any, FinalAudioForTurnMulti> =
  core.serialization.object({
    isFinalAudioForTurn: core.serialization.property(
      'is_final_audio_for_turn',
      core.serialization.boolean().optional(),
    ),
    contextId: core.serialization.property('context_id', core.serialization.string().optional()),
  });
export const finalAudioForTurnMultiResponse = finalAudioForTurnMulti;
export const finalAudioForTurnMultiRequest = finalAudioForTurnMulti;
