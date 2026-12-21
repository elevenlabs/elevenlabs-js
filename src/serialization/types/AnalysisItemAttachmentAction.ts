import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { analysisItemAttachmentAction } from '../../api/types/AnalysisItemAttachmentAction';

export const AnalysisItemAttachmentAction: core.serialization.Schema<
  AnalysisItemAttachmentAction.Raw,
  ElevenLabs.AnalysisItemAttachmentAction
> = analysisItemAttachmentAction;

export declare namespace AnalysisItemAttachmentAction {
  export type Raw = 'attach' | 'detach';
}
