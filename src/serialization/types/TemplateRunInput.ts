import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateRunInputRequest,
  templateRunInputResponse,
} from '../../api/types/TemplateRunInput';
import type { TemplateInputReference } from './TemplateInputReference';
import type { TemplateRunInputElement } from './TemplateRunInputElement';

export const TemplateRunInput: core.serialization.Schema<
  TemplateRunInput.Raw,
  ElevenLabs.TemplateRunInput
> = templateRunInputResponse;

export declare namespace TemplateRunInput {
  export type Raw =
    | string
    | boolean
    | number
    | number
    | TemplateInputReference.Raw
    | TemplateRunInputElement.Raw[];
}
