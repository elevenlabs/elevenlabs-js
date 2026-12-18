import * as core from '../../core';
import { IconTheme, iconTheme } from './IconTheme';

/**
 * An optionally-sized icon for display in a user interface (2025-11-25+).
 */
export interface Icon {
  src: string;
  mimeType?: string;
  sizes?: string[];
  theme?: IconTheme;
}
/**
 * zurg schema for the Icon model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const icon: core.serialization.Schema<any, Icon> = core.serialization.object({
  src: core.serialization.string(),
  mimeType: core.serialization.string().optional(),
  sizes: core.serialization.list(core.serialization.string()).optional(),
  theme: core.serialization.lazy(() => iconTheme).optional(),
});
export const iconResponse = icon;
export const iconRequest = icon;
