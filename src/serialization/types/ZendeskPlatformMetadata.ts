import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  zendeskPlatformMetadataRequest,
  zendeskPlatformMetadataResponse,
} from '../../api/types/ZendeskPlatformMetadata';

export const ZendeskPlatformMetadata: core.serialization.Schema<
  ZendeskPlatformMetadata.Raw,
  ElevenLabs.ZendeskPlatformMetadata
> = zendeskPlatformMetadataResponse;

export declare namespace ZendeskPlatformMetadata {
  export interface Raw {
    ticket_id: string;
  }
}
