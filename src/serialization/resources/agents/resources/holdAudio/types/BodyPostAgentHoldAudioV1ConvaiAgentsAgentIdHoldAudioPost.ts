import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  bodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPostRequest,
  bodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPostResponse,
} from '../../../../../../api/resources/agents/resources/holdAudio/types/BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost';

export const BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost: core.serialization.Schema<
  BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost.Raw,
  ElevenLabs.agents.holdAudio.BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost
> = bodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPostResponse;

export declare namespace BodyPostAgentHoldAudioV1ConvaiAgentsAgentIdHoldAudioPost {
  export interface Raw {
    hold_audio_file: core.file.Uploadable;
  }
}
