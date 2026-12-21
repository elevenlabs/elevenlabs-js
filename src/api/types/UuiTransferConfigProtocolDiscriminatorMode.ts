import * as core from '../../core';

export const UuiTransferConfigProtocolDiscriminatorMode = {
  Prefix: 'prefix',
  PdParameter: 'pd_parameter',
} as const;

export type UuiTransferConfigProtocolDiscriminatorMode =
  (typeof UuiTransferConfigProtocolDiscriminatorMode)[keyof typeof UuiTransferConfigProtocolDiscriminatorMode];

export const uuiTransferConfigProtocolDiscriminatorMode: core.serialization.Schema<
  any,
  UuiTransferConfigProtocolDiscriminatorMode
> = core.serialization.enum_(['prefix', 'pd_parameter']);
