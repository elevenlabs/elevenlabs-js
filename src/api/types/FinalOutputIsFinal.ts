import * as core from '../../core';

export const finalOutputIsFinal: core.serialization.Schema<any, FinalOutputIsFinal> =
  core.serialization.booleanLiteral(true);

export type FinalOutputIsFinal = true;
