import * as core from '../../core';

export const finalMultiIsFinal: core.serialization.Schema<any, FinalMultiIsFinal> =
  core.serialization.booleanLiteral(true);

export type FinalMultiIsFinal = true;
