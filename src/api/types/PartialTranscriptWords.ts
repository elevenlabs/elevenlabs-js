import { PartialTranscriptWordsItem } from './PartialTranscriptWordsItem';

/**
 * Draft words with speaker IDs when diarize is enabled. Speaker IDs and timestamps may change as more audio is received.
 */
export type PartialTranscriptWords = PartialTranscriptWordsItem[];
