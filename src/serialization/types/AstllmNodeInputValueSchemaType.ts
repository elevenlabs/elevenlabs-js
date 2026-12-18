import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astllmNodeInputValueSchemaType } from '../../api/types/AstllmNodeInputValueSchemaType';

export const AstllmNodeInputValueSchemaType: core.serialization.Schema<
  AstllmNodeInputValueSchemaType.Raw,
  ElevenLabs.AstllmNodeInputValueSchemaType
> = astllmNodeInputValueSchemaType;

export declare namespace AstllmNodeInputValueSchemaType {
  export type Raw = 'llm';
}
