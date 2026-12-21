import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astStringNodeOutputType } from '../../api/types/AstStringNodeOutputType';

export const AstStringNodeOutputType: core.serialization.Schema<
  AstStringNodeOutputType.Raw,
  ElevenLabs.AstStringNodeOutputType
> = astStringNodeOutputType;

export declare namespace AstStringNodeOutputType {
  export type Raw = 'string_literal';
}
