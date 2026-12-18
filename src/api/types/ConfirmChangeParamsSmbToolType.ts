import * as core from '../../core';

export const ConfirmChangeParamsSmbToolType = {
  SmbConfirmChange: 'smb_confirm_change',
} as const;

export type ConfirmChangeParamsSmbToolType =
  (typeof ConfirmChangeParamsSmbToolType)[keyof typeof ConfirmChangeParamsSmbToolType];

export const confirmChangeParamsSmbToolType: core.serialization.Schema<
  any,
  ConfirmChangeParamsSmbToolType
> = core.serialization.stringLiteral('smb_confirm_change');
