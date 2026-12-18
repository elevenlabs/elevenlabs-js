import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  analysisItemAttachmentResultDataRequest,
  analysisItemAttachmentResultDataResponse,
} from '../../api/types/AnalysisItemAttachmentResultData';
import type { AnalysisItemAttachmentAction } from './AnalysisItemAttachmentAction';

export const AnalysisItemAttachmentResultData: core.serialization.Schema<
  AnalysisItemAttachmentResultData.Raw,
  ElevenLabs.AnalysisItemAttachmentResultData
> = analysisItemAttachmentResultDataResponse;

export declare namespace AnalysisItemAttachmentResultData {
  export interface Raw {
    agent_id: string;
    branch_id: string;
    action: AnalysisItemAttachmentAction.Raw;
    changed: boolean;
  }
}
