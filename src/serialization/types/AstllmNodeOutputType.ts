import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astllmNodeOutputType } from '../../api/types/AstllmNodeOutputType';

export const AstllmNodeOutputType: core.serialization.Schema<
  AstllmNodeOutputType.Raw,
  ElevenLabs.AstllmNodeOutputType
> = astllmNodeOutputType;

export declare namespace AstllmNodeOutputType {
  export type Raw = 'llm';
}
