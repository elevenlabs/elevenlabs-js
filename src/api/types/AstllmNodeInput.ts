import * as core from '../../core';
import {
  AstllmNodeInputValueSchema,
  astllmNodeInputValueSchema,
} from './AstllmNodeInputValueSchema';
import { AstllmNodeInputPrompt, astllmNodeInputPrompt } from './AstllmNodeInputPrompt';

export type AstllmNodeInput = AstllmNodeInputValueSchema | AstllmNodeInputPrompt;

export const astllmNodeInput: core.serialization.Schema<any, AstllmNodeInput> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => astllmNodeInputValueSchema),
    core.serialization.lazy(() => astllmNodeInputPrompt),
  ]);
export const astllmNodeInputResponse = astllmNodeInput;
export const astllmNodeInputRequest = astllmNodeInput;
