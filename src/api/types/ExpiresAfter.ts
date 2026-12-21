import * as core from '../../core';
import { ExpiresAfterAnchor, expiresAfterAnchor } from './ExpiresAfterAnchor';

export interface ExpiresAfter {
  anchor?: ExpiresAfterAnchor;
  seconds: number;
}
/**
 * zurg schema for the ExpiresAfter model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const expiresAfter: core.serialization.Schema<any, ExpiresAfter> = core.serialization.object(
  {
    anchor: core.serialization.lazy(() => expiresAfterAnchor).optional(),
    seconds: core.serialization.number(),
  },
);
export const expiresAfterResponse = expiresAfter;
export const expiresAfterRequest = expiresAfter;
