import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateRunInputElementRequest,
  templateRunInputElementResponse,
} from '../../api/types/TemplateRunInputElement';
import type { TemplateInputReference } from './TemplateInputReference';

export const TemplateRunInputElement: core.serialization.Schema<
  TemplateRunInputElement.Raw,
  ElevenLabs.TemplateRunInputElement
> = templateRunInputElementResponse;

export declare namespace TemplateRunInputElement {
  export type Raw = string | boolean | number | number | TemplateInputReference.Raw | unknown[];
}
