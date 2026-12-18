import * as core from '../../core';

export const finalIsFinal: core.serialization.Schema<any, FinalIsFinal> =
  core.serialization.booleanLiteral(true);

export type FinalIsFinal = true;
