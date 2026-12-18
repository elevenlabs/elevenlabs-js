import * as core from '../../core';
import { MultimodalMessageTextType, multimodalMessageTextType } from './MultimodalMessageTextType';
import {
  MultimodalMessageTextSourceMedium,
  multimodalMessageTextSourceMedium,
} from './MultimodalMessageTextSourceMedium';

export interface MultimodalMessageText {
  id?: string;
  type?: MultimodalMessageTextType;
  text?: string;
  userIdentifier?: string;
  sourceMedium?: MultimodalMessageTextSourceMedium;
}
/**
 * zurg schema for the MultimodalMessageText model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const multimodalMessageText: core.serialization.Schema<any, MultimodalMessageText> =
  core.serialization.object({
    id: core.serialization.string().optional(),
    type: core.serialization.lazy(() => multimodalMessageTextType).optional(),
    text: core.serialization.string().optional(),
    userIdentifier: core.serialization.property(
      'user_identifier',
      core.serialization.string().optional(),
    ),
    sourceMedium: core.serialization.property(
      'source_medium',
      core.serialization.lazy(() => multimodalMessageTextSourceMedium).optional(),
    ),
  });
export const multimodalMessageTextResponse = multimodalMessageText;
export const multimodalMessageTextRequest = multimodalMessageText;
