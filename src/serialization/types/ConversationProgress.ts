import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationProgressRequest,
  conversationProgressResponse,
} from '../../api/types/ConversationProgress';

export const ConversationProgress: core.serialization.Schema<
  ConversationProgress.Raw,
  ElevenLabs.ConversationProgress
> = conversationProgressResponse;

export declare namespace ConversationProgress {
  export interface Raw {
    scheduled: number;
    scheduled_by_type: Record<string, number>;
    awaiting_permission: number;
    in_progress: number;
    awaiting_analysis: number;
  }
}
