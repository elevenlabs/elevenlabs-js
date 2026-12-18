import * as core from '../../core';

export interface FinalAudioForTurn {
  /** Signals the end of audio for a turn. Emitted after each explicit flush, new_turn/voice-switch boundary, and on connection close. All of the turn's audio, including any bytes buffered by streaming codecs (MP3, Opus, etc.), is delivered before this marker. */
  isFinalAudioForTurn?: boolean;
}
/**
 * zurg schema for the FinalAudioForTurn model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const finalAudioForTurn: core.serialization.Schema<any, FinalAudioForTurn> =
  core.serialization.object({
    isFinalAudioForTurn: core.serialization.property(
      'is_final_audio_for_turn',
      core.serialization.boolean().optional(),
    ),
  });
export const finalAudioForTurnResponse = finalAudioForTurn;
export const finalAudioForTurnRequest = finalAudioForTurn;
