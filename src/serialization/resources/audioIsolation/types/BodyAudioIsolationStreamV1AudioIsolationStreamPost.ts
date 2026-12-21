import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyAudioIsolationStreamV1AudioIsolationStreamPostRequest,
  bodyAudioIsolationStreamV1AudioIsolationStreamPostResponse,
} from '../../../../api/resources/audioIsolation/types/BodyAudioIsolationStreamV1AudioIsolationStreamPost';
import type { AudioIsolationStreamRequestFileFormat } from './AudioIsolationStreamRequestFileFormat';

export const BodyAudioIsolationStreamV1AudioIsolationStreamPost: core.serialization.Schema<
  BodyAudioIsolationStreamV1AudioIsolationStreamPost.Raw,
  ElevenLabs.audioIsolation.BodyAudioIsolationStreamV1AudioIsolationStreamPost
> = bodyAudioIsolationStreamV1AudioIsolationStreamPostResponse;

export declare namespace BodyAudioIsolationStreamV1AudioIsolationStreamPost {
  export interface Raw {
    audio: core.file.Uploadable;
    file_format?: AudioIsolationStreamRequestFileFormat.Raw | null;
  }
}
