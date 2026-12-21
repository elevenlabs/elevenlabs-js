import * as core from '../../core';

export const SpeakerNamesMessageType = {
  SpeakerNames: 'speaker_names',
} as const;

export type SpeakerNamesMessageType =
  (typeof SpeakerNamesMessageType)[keyof typeof SpeakerNamesMessageType];

export const speakerNamesMessageType: core.serialization.Schema<any, SpeakerNamesMessageType> =
  core.serialization.stringLiteral('speaker_names');
