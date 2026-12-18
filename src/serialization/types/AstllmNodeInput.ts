import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { astllmNodeInputRequest, astllmNodeInputResponse } from '../../api/types/AstllmNodeInput';
import type { AstllmNodeInputPrompt } from './AstllmNodeInputPrompt';
import type { AstllmNodeInputValueSchema } from './AstllmNodeInputValueSchema';

export const AstllmNodeInput: core.serialization.Schema<
  AstllmNodeInput.Raw,
  ElevenLabs.AstllmNodeInput
> = astllmNodeInputResponse;

export declare namespace AstllmNodeInput {
  export type Raw = AstllmNodeInputValueSchema.Raw | AstllmNodeInputPrompt.Raw;
}
