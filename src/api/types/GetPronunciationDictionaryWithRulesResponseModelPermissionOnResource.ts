import * as core from '../../core';

export const GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource =
  (typeof GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource)[keyof typeof GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource];

export const getPronunciationDictionaryWithRulesResponseModelPermissionOnResource: core.serialization.Schema<
  any,
  GetPronunciationDictionaryWithRulesResponseModelPermissionOnResource
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
