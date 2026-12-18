import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astNumberNodeOutputType } from '../../api/types/AstNumberNodeOutputType';

export const AstNumberNodeOutputType: core.serialization.Schema<
  AstNumberNodeOutputType.Raw,
  ElevenLabs.AstNumberNodeOutputType
> = astNumberNodeOutputType;

export declare namespace AstNumberNodeOutputType {
  export type Raw = 'number_literal';
}
