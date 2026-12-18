import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sayNodeLiteralMessageOutputType } from '../../api/types/SayNodeLiteralMessageOutputType';

export const SayNodeLiteralMessageOutputType: core.serialization.Schema<
  SayNodeLiteralMessageOutputType.Raw,
  ElevenLabs.SayNodeLiteralMessageOutputType
> = sayNodeLiteralMessageOutputType;

export declare namespace SayNodeLiteralMessageOutputType {
  export type Raw = 'literal';
}
