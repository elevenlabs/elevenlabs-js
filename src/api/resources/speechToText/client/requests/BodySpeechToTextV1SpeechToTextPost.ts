import type * as core from '../../../../../core';
import {
  ConvertSpeechToTextRequestNumbersFormat,
  convertSpeechToTextRequestNumbersFormat,
} from '../../types/ConvertSpeechToTextRequestNumbersFormat';
import {
  ConvertSpeechToTextRequestTimestampsGranularity,
  convertSpeechToTextRequestTimestampsGranularity,
} from '../../types/ConvertSpeechToTextRequestTimestampsGranularity';
import { AdditionalFormats } from '../../../../types/AdditionalFormats';
import { ExportOptions, exportOptions } from '../../../../types/ExportOptions';
import {
  ConvertSpeechToTextRequestFileFormat,
  convertSpeechToTextRequestFileFormat,
} from '../../types/ConvertSpeechToTextRequestFileFormat';
import {
  ConvertSpeechToTextRequestMultichannelOutputStyle,
  convertSpeechToTextRequestMultichannelOutputStyle,
} from '../../types/ConvertSpeechToTextRequestMultichannelOutputStyle';
import {
  ConvertSpeechToTextRequestWebhookMetadata,
  convertSpeechToTextRequestWebhookMetadata,
} from '../../types/ConvertSpeechToTextRequestWebhookMetadata';
import {
  ConvertSpeechToTextRequestEntityDetection,
  convertSpeechToTextRequestEntityDetection,
} from '../../types/ConvertSpeechToTextRequestEntityDetection';
import {
  ConvertSpeechToTextRequestEntityRedaction,
  convertSpeechToTextRequestEntityRedaction,
} from '../../types/ConvertSpeechToTextRequestEntityRedaction';

export interface BodySpeechToTextV1SpeechToTextPost {
  /** A single-use authentication token created via POST /v1/single-use-token/batch_scribe. This token can only be used once and expires after 15 minutes. Alternative to API key or bearer token authentication for frontend clients. */
  token?: string;
  /** When enable_logging is set to false zero retention mode will be used for the request. This will mean log and transcript storage features are unavailable for this request. Zero retention mode may only be used by enterprise customers. */
  enableLogging?: boolean;
  /** The ID of the model to use for transcription. */
  modelId: string;
  /** The file to transcribe (100ms minimum audio length). All major audio and video formats are supported. Exactly one of the file or cloud_storage_url parameters must be provided. The file size must be less than 5.0GB. */
  file?: core.file.Uploadable;
  /** An ISO-639-1 or ISO-639-3 language_code corresponding to the language of the audio file. Can sometimes improve transcription performance if known beforehand. Defaults to null, in this case the language is predicted automatically. */
  languageCode?: string;
  /** Additional ISO-639-1 or ISO-639-3 language codes that may be present in the audio, alongside language_code. Improves transcription accuracy for multilingual audio. Supported by scribe_v3. */
  secondaryLanguageCodes?: string[];
  /** How numbers are formatted in the transcript: 'digits' (e.g. '42') or 'words' (e.g. 'forty-two'). Supported by scribe_v3. */
  numbersFormat?: ConvertSpeechToTextRequestNumbersFormat;
  /** Natural-language instruction applied to the final transcript (max 2000 characters). The edited text is returned in 'edited_transcript' alongside the original transcript. Cannot be combined with entity_detection, entity_redaction or use_multi_channel. Usage of this parameter will incur an additional 30% surcharge on the base transcription cost, billed for at least 10 seconds of audio. */
  transcriptEdit?: string;
  /** Whether to tag audio events like (laughter), (footsteps), etc. in the transcription. */
  tagAudioEvents?: boolean;
  /** The maximum amount of speakers talking in the uploaded file. Can help with predicting who speaks when. The maximum amount of speakers that can be predicted is 32. Defaults to null, in this case the amount of speakers is set to the maximum value the model supports. */
  numSpeakers?: number;
  /** The granularity of the timestamps in the transcription. 'word' provides word-level timestamps and 'character' provides character-level timestamps per word. */
  timestampsGranularity?: ConvertSpeechToTextRequestTimestampsGranularity;
  /** Whether to annotate which speaker is currently talking in the uploaded file. */
  diarize?: boolean;
  /** Diarization threshold to apply during speaker diarization. A higher value means there will be a lower chance of one speaker being diarized as two different speakers but also a higher chance of two different speakers being diarized as one speaker (less total speakers predicted). A low value means there will be a higher chance of one speaker being diarized as two different speakers but also a lower chance of two different speakers being diarized as one speaker (more total speakers predicted). Can only be set when diarize=True and num_speakers=None. Defaults to None, in which case we will choose a threshold based on the model_id (0.22 usually). */
  diarizationThreshold?: number;
  additionalFormats?: AdditionalFormats;
  /** The format of input audio. Options are 'pcm_s16le_16' or 'other' For `pcm_s16le_16`, the input audio must be 16-bit PCM at a 16kHz sample rate, single channel (mono), and little-endian byte order. Latency will be lower than with passing an encoded waveform. */
  fileFormat?: ConvertSpeechToTextRequestFileFormat;
  /** The URL of an audio or video file to transcribe. Supports hosted video or audio files, YouTube video URLs, TikTok video URLs, and other video hosting services. */
  sourceUrl?: string;
  /** Whether to send the transcription result to configured speech-to-text webhooks.  If set the request will return early without the transcription, which will be delivered later via webhook. */
  webhook?: boolean;
  /** Optional specific webhook ID to send the transcription result to. Only valid when webhook is set to true. If not provided, transcription will be sent to all configured speech-to-text webhooks. */
  webhookId?: string;
  /** Controls the randomness of the transcription output. Accepts values between 0.0 and 2.0, where higher values result in more diverse and less deterministic results. If omitted, we will use a temperature based on the model you selected which is usually 0. */
  temperature?: number;
  /** If specified, our system will make a best effort to sample deterministically, such that repeated requests with the same seed and parameters should return the same result. Determinism is not guaranteed. Must be an integer between 0 and 2147483647. */
  seed?: number;
  /** Whether the audio file contains multiple channels where each channel contains a single speaker. When enabled, each channel is transcribed independently. By default a separate transcript is returned per channel; set multichannel_output_style='combined' to instead receive a single transcript with all channels merged and sorted by time. Each word in the response includes a 'channel_index' field indicating which channel it was spoken on. A maximum of 5 channels is supported. Each channel is billed independently at the full audio duration, so cost scales linearly with the number of channels. */
  useMultiChannel?: boolean;
  /** Controls the response shape when use_multi_channel is enabled. 'separate' (default) returns one transcript per channel under 'transcripts'. 'combined' merges all channels into a single transcript whose words are sorted by start time, each carrying a 'channel_index' - matching the single-channel response shape. 'combined' requires timestamps (timestamps_granularity must not be 'none') and does not support entity detection or redaction. */
  multichannelOutputStyle?: ConvertSpeechToTextRequestMultichannelOutputStyle;
  /** Optional metadata to be included in the webhook response. This should be a JSON string representing an object with a maximum depth of 2 levels and maximum size of 16KB. Useful for tracking internal IDs, job references, or other contextual information. */
  webhookMetadata?: ConvertSpeechToTextRequestWebhookMetadata;
  /** Detect entities in the transcript. Can be 'all' to detect all entities, a single entity type or category string, or a list of entity types/categories. Categories include 'pii', 'phi', 'pci', 'other', 'offensive_language'. When enabled, detected entities will be returned in the 'entities' field with their text, type, and character positions. */
  entityDetection?: ConvertSpeechToTextRequestEntityDetection;
  /** If true, the transcription will not have any filler words, false starts and non-speech sounds. Supported by scribe_v2, scribe_v2_medical and scribe_v3. */
  noVerbatim?: boolean;
  /** Whether to use the speaker library for identifying known speakers during diarization. When enabled and diarize is true, detected speakers will be matched against registered speakers in the workspace's speaker library. */
  useSpeakerLibrary?: boolean;
  /** Whether to detect speaker roles (agent vs customer). Requires diarize=true. Cannot be used with use_multi_channel=true. When enabled, speaker_id values will be 'agent' and 'customer' instead of 'speaker_0', 'speaker_1', etc. Usage incurs an additional 10% surcharge on base transcription cost. */
  detectSpeakerRoles?: boolean;
  /** Whether to infer the names of diarized speakers from the conversation (introductions, greetings, people addressed by name). Requires diarize=true. Cannot be used with detect_speaker_roles, use_speaker_library or entity_redaction. Not available in data residency environments. When enabled, speaker_names maps each named speaker_id to the inferred name, and additional_formats exports label named speakers by name. */
  inferSpeakerNames?: boolean;
  /** Redact entities from the transcript text. Accepts the same format as entity_detection: 'all', a category ('pii', 'phi'), or specific entity types. Must be a subset of entity_detection. When redaction is enabled, the entities field will not be returned. */
  entityRedaction?: ConvertSpeechToTextRequestEntityRedaction;
  /** How to format redacted entities. 'redacted' replaces with {REDACTED}, 'entity_type' replaces with {ENTITY_TYPE}, 'enumerated_entity_type' replaces with {ENTITY_TYPE_N} where N enumerates each occurrence. Only used when entity_redaction is set. */
  entityRedactionMode?: string;
  /** A list of keyterms to bias the transcription towards.           The keyterms are words or phrases you want the model to recognise more accurately.           The number of keyterms cannot exceed 1000.           The length of each keyterm must be at most 50 characters.           Keyterms can contain at most 5 words (after normalisation).           For example ["hello", "world", "technical term"].           The following characters are not supported: `<`, `>`, `{`, `}`, `[`, `]`, `\`.           Usage of this parameter will incur an additional 20% surcharge on the base transcription cost.           When more than 100 keyterms are provided, a minimum billable duration of 20 seconds applies per request. */
  keyterms?: string[];
}
