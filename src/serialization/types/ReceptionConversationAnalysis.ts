import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionConversationAnalysisRequest,
  receptionConversationAnalysisResponse,
} from '../../api/types/ReceptionConversationAnalysis';
import type { PriorityIntent } from './PriorityIntent';

export const ReceptionConversationAnalysis: core.serialization.Schema<
  ReceptionConversationAnalysis.Raw,
  ElevenLabs.ReceptionConversationAnalysis
> = receptionConversationAnalysisResponse;

export declare namespace ReceptionConversationAnalysis {
  export interface Raw {
    title: string | null;
    summary: string | null;
    intent: string | null;
    priority: PriorityIntent.Raw | null;
    is_spam: boolean;
  }
}
