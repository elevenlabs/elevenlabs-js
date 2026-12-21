import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisItemAttachmentDestinationRequest,
  analysisItemAttachmentDestinationResponse,
} from '../../api/types/AnalysisItemAttachmentDestination';

export const AnalysisItemAttachmentDestination: core.serialization.Schema<
  AnalysisItemAttachmentDestination.Raw,
  ElevenLabs.AnalysisItemAttachmentDestination
> = analysisItemAttachmentDestinationResponse;

export declare namespace AnalysisItemAttachmentDestination {
  export interface Raw {
    agent_id: string;
    branch_id: string;
  }
}
