import * as core from '../../core';

export interface VoiceDesignRequest {
  /** Description to use for the created voice. */
  voiceDescription: string;
  /** Text to generate, text length has to be between 100 and 1000. */
  text?: string;
  /** Whether to automatically generate a text suitable for the voice description. */
  autoGenerateText?: boolean;
  /** Controls the volume level of the generated voice. -1 is quietest, 1 is loudest, 0 corresponds to roughly -24 LUFS. Not supported with eleven_ttv_v4; describe the loudness in the voice description instead, such as 'a soft, whispery voice'. */
  loudness?: number;
  /** Higher quality results in better voice output but less variety. */
  quality?: number;
  /** Random number that controls the voice generation. Same seed with same inputs produces same voice. */
  seed?: number;
  /** Controls how closely the AI follows the prompt. Lower numbers give the AI more freedom to be creative, while higher numbers force it to stick more to the prompt. High numbers can cause voice to sound artificial or robotic. We recommend to use longer, more detailed prompts at lower Guidance Scale. With eleven_ttv_v4, values are limited to 2.5 to 7.5, and remixes don't use it. */
  guidanceScale?: number;
  /** Whether to enhance the voice description using AI to add more detail and improve voice generation quality. When enabled, the system will automatically expand simple prompts into more detailed voice descriptions. Defaults to False */
  shouldEnhance?: boolean;
}
/**
 * zurg schema for the VoiceDesignRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceDesignRequest: core.serialization.Schema<any, VoiceDesignRequest> =
  core.serialization.object({
    voiceDescription: core.serialization.property('voice_description', core.serialization.string()),
    text: core.serialization.string().optional(),
    autoGenerateText: core.serialization.property(
      'auto_generate_text',
      core.serialization.boolean().optional(),
    ),
    loudness: core.serialization.number().optional(),
    quality: core.serialization.number().optional(),
    seed: core.serialization.number().optional(),
    guidanceScale: core.serialization.property(
      'guidance_scale',
      core.serialization.number().optional(),
    ),
    shouldEnhance: core.serialization.property(
      'should_enhance',
      core.serialization.boolean().optional(),
    ),
  });
export const voiceDesignRequestResponse = voiceDesignRequest;
export const voiceDesignRequestRequest = voiceDesignRequest;
