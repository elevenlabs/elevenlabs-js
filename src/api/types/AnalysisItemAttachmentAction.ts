import * as core from '../../core';

export const AnalysisItemAttachmentAction = {
  Attach: 'attach',
  Detach: 'detach',
} as const;

export type AnalysisItemAttachmentAction =
  (typeof AnalysisItemAttachmentAction)[keyof typeof AnalysisItemAttachmentAction];

export const analysisItemAttachmentAction: core.serialization.Schema<
  any,
  AnalysisItemAttachmentAction
> = core.serialization.enum_(['attach', 'detach']);
