import * as core from '../../core';
import { AstStringNodeOutputType, astStringNodeOutputType } from './AstStringNodeOutputType';

export interface AstStringNodeOutput {
  type: 'string_literal';
  /** Value of this literal. */
  value: string;
}
/**
 * zurg schema for the AstStringNodeOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astStringNodeOutput: core.serialization.Schema<any, AstStringNodeOutput> =
  core.serialization.object({
    value: core.serialization.string(),
  }) as unknown as core.serialization.Schema<any, AstStringNodeOutput>;
export const astStringNodeOutputResponse = astStringNodeOutput;
export const astStringNodeOutputRequest = astStringNodeOutput;
