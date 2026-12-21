import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  userTranscriptUserTranscriptItemRequest,
  userTranscriptUserTranscriptItemResponse,
} from '../../api/types/UserTranscriptUserTranscriptItem';

export const UserTranscriptUserTranscriptItem: core.serialization.Schema<
  UserTranscriptUserTranscriptItem.Raw,
  ElevenLabs.UserTranscriptUserTranscriptItem
> = userTranscriptUserTranscriptItemResponse;

export declare namespace UserTranscriptUserTranscriptItem {
  export interface Raw {
    role: string;
    content: string;
  }
}
