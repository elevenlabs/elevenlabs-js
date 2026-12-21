import * as core from '../../core';
import { AstNullNodeOutputType, astNullNodeOutputType } from './AstNullNodeOutputType';

export interface AstNullNodeOutput {
  type: 'null_literal';
}
/**
 * zurg schema for the AstNullNodeOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astNullNodeOutput: core.serialization.Schema<any, AstNullNodeOutput> =
  core.serialization.object({}) as unknown as core.serialization.Schema<any, AstNullNodeOutput>;
export const astNullNodeOutputResponse = astNullNodeOutput;
export const astNullNodeOutputRequest = astNullNodeOutput;
