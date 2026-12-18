import * as core from '../../core';
import { VoiceReferenceType, voiceReferenceType } from './VoiceReferenceType';

/**
 * A voice this workspace can use.
 */
export interface VoiceReference {
  type: 'voice';
  /** The ID of a voice in this workspace. */
  voiceId: string;
}
/**
 * zurg schema for the VoiceReference model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const voiceReference: core.serialization.Schema<any, VoiceReference> =
  core.serialization.object({
    voiceId: core.serialization.property('voice_id', core.serialization.string()),
  }) as unknown as core.serialization.Schema<any, VoiceReference>;
export const voiceReferenceResponse = voiceReference;
export const voiceReferenceRequest = voiceReference;
