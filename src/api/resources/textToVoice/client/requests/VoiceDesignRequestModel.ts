import { AllowedOutputFormats, allowedOutputFormats } from '../../../../types/AllowedOutputFormats';
import {
  VoiceDesignRequestModelModelId,
  voiceDesignRequestModelModelId,
} from '../../types/VoiceDesignRequestModelModelId';

export interface VoiceDesignRequestModel {
  /** Output format of the generated audio. Formatted as codec_sample_rate_bitrate. So an mp3 with 22.05kHz sample rate at 32kbs is represented as mp3_22050_32. MP3 with 192kbps bitrate requires you to be subscribed to Creator tier or above. PCM with 44.1kHz sample rate requires you to be subscribed to Pro tier or above. Note that the μ-law format (sometimes written mu-law, often approximated as u-law) is commonly used for Twilio audio inputs. */
  outputFormat?: AllowedOutputFormats;
  /** Description to use for the created voice. */
  voiceDescription: string;
  /** Model to use for the voice generation. Possible values: eleven_multilingual_ttv_v2, eleven_ttv_v3, eleven_ttv_v4. */
  modelId?: VoiceDesignRequestModelModelId;
  /** Text to generate, text length has to be between 100 and 1000. */
  text?: string;
  /** Whether to automatically generate a text suitable for the voice description. */
  autoGenerateText?: boolean;
  /** Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS. Not supported with eleven_ttv_v4; describe the loudness in the voice description instead, such as 'a soft, whispery voice'. */
  loudness?: number;
  /** Random number that controls the voice generation. Same seed with same inputs produces same voice. */
  seed?: number;
  /** Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale. With eleven_ttv_v4, values are limited to 2.5 to 7.5, and remixes don't use it. */
  guidanceScale?: number;
  /** Determines whether the Text to Voice previews should be included in the response. If true, only the generated IDs will be returned which can then be streamed via the /v1/text-to-voice/:generated_voice_id/stream endpoint. */
  streamPreviews?: boolean;
  /** Whether to enhance the voice description using AI to add more detail and improve voice generation quality. When enabled, the system will automatically expand simple prompts into more detailed voice descriptions. Defaults to False */
  shouldEnhance?: boolean;
  /** The remixing session id. */
  remixingSessionId?: string;
  /** The id of the remixing session iteration where these generations should be attached to. If not provided, a new iteration will be created. */
  remixingSessionIterationId?: string;
  /** Higher quality results in better voice output but less variety. */
  quality?: number;
  /** Reference audio to use for the voice generation. The audio should be base64 encoded. Not supported with eleven_multilingual_ttv_v2. */
  referenceAudioBase64?: string;
  /** How strongly the prompt edits the voice, from 0 (subtle) to 1 (full edit). Higher values follow the prompt more closely but can sound less like the original voice. Defaults to 0.6 with eleven_ttv_v4. */
  promptStrength?: number;
}
