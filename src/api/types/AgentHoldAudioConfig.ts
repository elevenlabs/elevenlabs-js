import * as core from '../../core';

/**
 * Custom hold audio played on loop to callers waiting in the agent's queue.

Set by uploading a file through the agent hold-audio endpoint. Values sent in
agent create or update requests are ignored.
 */
export interface AgentHoldAudioConfig {
  /** Storage path of the uploaded clip */
  audioPath: string;
  /** Public CDN URL of the uploaded clip */
  audioUrl: string;
  /** Filename of the uploaded clip as provided by the user */
  originalFilename: string;
  /** Duration of the uploaded clip in seconds */
  durationSecs: number;
  /** Size of the uploaded clip in bytes */
  sizeBytes: number;
}
/**
 * zurg schema for the AgentHoldAudioConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentHoldAudioConfig: core.serialization.Schema<any, AgentHoldAudioConfig> =
  core.serialization.object({
    audioPath: core.serialization.property('audio_path', core.serialization.string()),
    audioUrl: core.serialization.property('audio_url', core.serialization.string()),
    originalFilename: core.serialization.property('original_filename', core.serialization.string()),
    durationSecs: core.serialization.property('duration_secs', core.serialization.number()),
    sizeBytes: core.serialization.property('size_bytes', core.serialization.number()),
  });
export const agentHoldAudioConfigResponse = agentHoldAudioConfig;
export const agentHoldAudioConfigRequest = agentHoldAudioConfig;
