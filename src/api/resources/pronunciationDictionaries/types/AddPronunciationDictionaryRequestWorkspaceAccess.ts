import * as core from '../../../../core';

export const AddPronunciationDictionaryRequestWorkspaceAccess = {
  Admin: 'admin',
  Editor: 'editor',
  Commenter: 'commenter',
  Viewer: 'viewer',
} as const;

export type AddPronunciationDictionaryRequestWorkspaceAccess =
  (typeof AddPronunciationDictionaryRequestWorkspaceAccess)[keyof typeof AddPronunciationDictionaryRequestWorkspaceAccess];

export const addPronunciationDictionaryRequestWorkspaceAccess: core.serialization.Schema<
  any,
  AddPronunciationDictionaryRequestWorkspaceAccess
> = core.serialization.enum_(['admin', 'editor', 'commenter', 'viewer']);
