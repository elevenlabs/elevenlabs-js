import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astBooleanNodeOutputType } from '../../api/types/AstBooleanNodeOutputType';

export const AstBooleanNodeOutputType: core.serialization.Schema<
  AstBooleanNodeOutputType.Raw,
  ElevenLabs.AstBooleanNodeOutputType
> = astBooleanNodeOutputType;

export declare namespace AstBooleanNodeOutputType {
  export type Raw = 'boolean_literal';
}
