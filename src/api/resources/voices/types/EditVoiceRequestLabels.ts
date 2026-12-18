import * as core from '../../../../core';

/**
 * Labels for the voice. Keys can be language, accent, gender, or age.
 */
export type EditVoiceRequestLabels = Record<string, string> | string;

export const editVoiceRequestLabels: core.serialization.Schema<any, EditVoiceRequestLabels> =
  core.serialization.undiscriminatedUnion([
    core.serialization.record(core.serialization.string(), core.serialization.string()),
    core.serialization.string(),
  ]);
export const editVoiceRequestLabelsResponse = editVoiceRequestLabels;
export const editVoiceRequestLabelsRequest = editVoiceRequestLabels;
