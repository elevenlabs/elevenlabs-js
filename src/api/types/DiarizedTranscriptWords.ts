import { DiarizedTranscriptWordsItem } from './DiarizedTranscriptWordsItem';

/**
 * The words, as in batch diarization, each with its speaker_id, null where the speaker could not be identified.
 */
export type DiarizedTranscriptWords = DiarizedTranscriptWordsItem[];
