import * as core from '../../core';
import { TextOutputItemType, textOutputItemType } from './TextOutputItemType';
import { TextOutputItemRole, textOutputItemRole } from './TextOutputItemRole';

export interface TextOutputItem {
  type?: TextOutputItemType;
  role: TextOutputItemRole;
  id?: string;
  text: string;
  createdAtUnixMs?: number;
}
/**
 * zurg schema for the TextOutputItem model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const textOutputItem: core.serialization.Schema<any, TextOutputItem> =
  core.serialization.object({
    type: core.serialization.lazy(() => textOutputItemType).optional(),
    role: core.serialization.lazy(() => textOutputItemRole),
    id: core.serialization.string().optional(),
    text: core.serialization.string(),
    createdAtUnixMs: core.serialization.property(
      'created_at_unix_ms',
      core.serialization.number().optional(),
    ),
  });
export const textOutputItemResponse = textOutputItem;
export const textOutputItemRequest = textOutputItem;
