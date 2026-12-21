import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astllmNodeInputPromptType } from '../../api/types/AstllmNodeInputPromptType';

export const AstllmNodeInputPromptType: core.serialization.Schema<
  AstllmNodeInputPromptType.Raw,
  ElevenLabs.AstllmNodeInputPromptType
> = astllmNodeInputPromptType;

export declare namespace AstllmNodeInputPromptType {
  export type Raw = 'llm';
}
