import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astNullNodeOutputType } from '../../api/types/AstNullNodeOutputType';

export const AstNullNodeOutputType: core.serialization.Schema<
  AstNullNodeOutputType.Raw,
  ElevenLabs.AstNullNodeOutputType
> = astNullNodeOutputType;

export declare namespace AstNullNodeOutputType {
  export type Raw = 'null_literal';
}
