import * as core from '../../../../../../core';

/**
 * Labels for the voice. Keys can be language, accent, gender, or age.
 */
export type AddVoiceRequestLabels = Record<string, string> | string;

export const addVoiceRequestLabels: core.serialization.Schema<any, AddVoiceRequestLabels> =
  core.serialization.undiscriminatedUnion([
    core.serialization.record(core.serialization.string(), core.serialization.string()),
    core.serialization.string(),
  ]);
export const addVoiceRequestLabelsResponse = addVoiceRequestLabels;
export const addVoiceRequestLabelsRequest = addVoiceRequestLabels;
