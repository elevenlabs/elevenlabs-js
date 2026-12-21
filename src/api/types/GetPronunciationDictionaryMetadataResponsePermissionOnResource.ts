import * as core from '../../core';

export const GetPronunciationDictionaryMetadataResponsePermissionOnResource = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type GetPronunciationDictionaryMetadataResponsePermissionOnResource =
  (typeof GetPronunciationDictionaryMetadataResponsePermissionOnResource)[keyof typeof GetPronunciationDictionaryMetadataResponsePermissionOnResource];

export const getPronunciationDictionaryMetadataResponsePermissionOnResource: core.serialization.Schema<
  any,
  GetPronunciationDictionaryMetadataResponsePermissionOnResource
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
