import * as core from '../../core';
import { OTelAttribute, oTelAttribute } from './OTelAttribute';

export interface OTelResource {
  attributes: OTelAttribute[];
}
/**
 * zurg schema for the OTelResource model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const oTelResource: core.serialization.Schema<any, OTelResource> = core.serialization.object(
  {
    attributes: core.serialization.list(core.serialization.lazy(() => oTelAttribute)),
  },
);
export const oTelResourceResponse = oTelResource;
export const oTelResourceRequest = oTelResource;
