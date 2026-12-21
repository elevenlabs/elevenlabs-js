import * as core from '../../core';

export interface DependentUnknownMcpServerIdentifier {
  id: string;
}
/**
 * zurg schema for the DependentUnknownMcpServerIdentifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dependentUnknownMcpServerIdentifier: core.serialization.Schema<
  any,
  DependentUnknownMcpServerIdentifier
> = core.serialization.object({
  id: core.serialization.string(),
});
export const dependentUnknownMcpServerIdentifierResponse = dependentUnknownMcpServerIdentifier;
export const dependentUnknownMcpServerIdentifierRequest = dependentUnknownMcpServerIdentifier;
