import * as core from '../../core';

export const AddPronunciationDictionaryResponseModelPermissionOnResource = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type AddPronunciationDictionaryResponseModelPermissionOnResource =
  (typeof AddPronunciationDictionaryResponseModelPermissionOnResource)[keyof typeof AddPronunciationDictionaryResponseModelPermissionOnResource];

export const addPronunciationDictionaryResponseModelPermissionOnResource: core.serialization.Schema<
  any,
  AddPronunciationDictionaryResponseModelPermissionOnResource
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
