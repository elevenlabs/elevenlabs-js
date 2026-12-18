import * as core from '../../core';

export interface ProjectVoiceResponseModel {
  projectVoiceRefId: string;
  voiceId: string;
  alias: string;
  stability: number;
  similarityBoost: number;
  style: number;
  isPinned: boolean;
  useSpeakerBoost: boolean;
  volumeGain: number;
  speed: number;
}
/**
 * zurg schema for the ProjectVoiceResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const projectVoiceResponseModel: core.serialization.Schema<any, ProjectVoiceResponseModel> =
  core.serialization.object({
    projectVoiceRefId: core.serialization.property(
      'project_voice_ref_id',
      core.serialization.string(),
    ),
    voiceId: core.serialization.property('voice_id', core.serialization.string()),
    alias: core.serialization.string(),
    stability: core.serialization.number(),
    similarityBoost: core.serialization.property('similarity_boost', core.serialization.number()),
    style: core.serialization.number(),
    isPinned: core.serialization.property('is_pinned', core.serialization.boolean()),
    useSpeakerBoost: core.serialization.property('use_speaker_boost', core.serialization.boolean()),
    volumeGain: core.serialization.property('volume_gain', core.serialization.number()),
    speed: core.serialization.number(),
  });
export const projectVoiceResponseModelResponse = projectVoiceResponseModel;
export const projectVoiceResponseModelRequest = projectVoiceResponseModel;
