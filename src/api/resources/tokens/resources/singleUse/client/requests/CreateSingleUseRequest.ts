export interface CreateSingleUseRequest {
  /** Closes the realtime transcription session opened with this token after this many seconds. Only for realtime_scribe tokens. */
  maxSessionDurationSeconds?: number;
}
