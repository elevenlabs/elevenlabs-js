import * as core from '../../core';

export const ProjectCreationMetaType = {
  Blank: 'blank',
  GeneratePodcast: 'generate_podcast',
  AutoAssignVoices: 'auto_assign_voices',
  DubVideo: 'dub_video',
  ImportSpeech: 'import_speech',
} as const;

export type ProjectCreationMetaType =
  (typeof ProjectCreationMetaType)[keyof typeof ProjectCreationMetaType];

export const projectCreationMetaType: core.serialization.Schema<any, ProjectCreationMetaType> =
  core.serialization.enum_([
    'blank',
    'generate_podcast',
    'auto_assign_voices',
    'dub_video',
    'import_speech',
  ]);
