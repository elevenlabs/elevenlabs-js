import * as core from '../../core';
import {
  DependentAvailableMcpServerIdentifierAccessLevel,
  dependentAvailableMcpServerIdentifierAccessLevel,
} from './DependentAvailableMcpServerIdentifierAccessLevel';

export interface DependentAvailableMcpServerIdentifier {
  id: string;
  name: string;
  createdAtUnixSecs: number;
  accessLevel: DependentAvailableMcpServerIdentifierAccessLevel;
}
/**
 * zurg schema for the DependentAvailableMcpServerIdentifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dependentAvailableMcpServerIdentifier: core.serialization.Schema<
  any,
  DependentAvailableMcpServerIdentifier
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string(),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  accessLevel: core.serialization.property(
    'access_level',
    core.serialization.lazy(() => dependentAvailableMcpServerIdentifierAccessLevel),
  ),
});
export const dependentAvailableMcpServerIdentifierResponse = dependentAvailableMcpServerIdentifier;
export const dependentAvailableMcpServerIdentifierRequest = dependentAvailableMcpServerIdentifier;
