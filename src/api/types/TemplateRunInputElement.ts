import * as core from '../../core';
import { TemplateInputReference, templateInputReference } from './TemplateInputReference';

/**
 * One element of an array-valued TemplateRunInput. Same members as TemplateRunInput; nested arrays are untyped (stopgap for a recursive-union generator bug).
 */
export type TemplateRunInputElement =
  | string
  | boolean
  | number
  | number
  | TemplateInputReference
  | unknown[];

export const templateRunInputElement: core.serialization.Schema<any, TemplateRunInputElement> =
  core.serialization.undiscriminatedUnion([
    core.serialization.string(),
    core.serialization.boolean(),
    core.serialization.number(),
    core.serialization.number(),
    core.serialization.lazy(() => templateInputReference),
    core.serialization.list(core.serialization.unknown()),
  ]);
export const templateRunInputElementResponse = templateRunInputElement;
export const templateRunInputElementRequest = templateRunInputElement;
