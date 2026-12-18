import * as core from '../../core';

export const SpeakersMergedMessageType = {
  SpeakersMerged: 'speakers_merged',
} as const;

export type SpeakersMergedMessageType =
  (typeof SpeakersMergedMessageType)[keyof typeof SpeakersMergedMessageType];

export const speakersMergedMessageType: core.serialization.Schema<any, SpeakersMergedMessageType> =
  core.serialization.stringLiteral('speakers_merged');
