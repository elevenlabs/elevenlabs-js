import * as core from '../../core';

export const PronunciationDictionaryVersionResponseModelPermissionOnResource = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type PronunciationDictionaryVersionResponseModelPermissionOnResource =
  (typeof PronunciationDictionaryVersionResponseModelPermissionOnResource)[keyof typeof PronunciationDictionaryVersionResponseModelPermissionOnResource];

export const pronunciationDictionaryVersionResponseModelPermissionOnResource: core.serialization.Schema<
  any,
  PronunciationDictionaryVersionResponseModelPermissionOnResource
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
