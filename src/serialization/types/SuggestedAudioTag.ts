import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  suggestedAudioTagRequest,
  suggestedAudioTagResponse,
} from '../../api/types/SuggestedAudioTag';

export const SuggestedAudioTag: core.serialization.Schema<
  SuggestedAudioTag.Raw,
  ElevenLabs.SuggestedAudioTag
> = suggestedAudioTagResponse;

export declare namespace SuggestedAudioTag {
  export interface Raw {
    tag: string;
    description?: string | null;
  }
}
