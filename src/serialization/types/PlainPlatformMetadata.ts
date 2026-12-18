import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  plainPlatformMetadataRequest,
  plainPlatformMetadataResponse,
} from '../../api/types/PlainPlatformMetadata';

export const PlainPlatformMetadata: core.serialization.Schema<
  PlainPlatformMetadata.Raw,
  ElevenLabs.PlainPlatformMetadata
> = plainPlatformMetadataResponse;

export declare namespace PlainPlatformMetadata {
  export interface Raw {
    thread_id: string;
    workspace_id: string;
  }
}
