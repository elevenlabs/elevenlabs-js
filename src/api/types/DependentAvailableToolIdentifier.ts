import * as core from '../../core';
import {
  DependentAvailableToolIdentifierAccessLevel,
  dependentAvailableToolIdentifierAccessLevel,
} from './DependentAvailableToolIdentifierAccessLevel';

export interface DependentAvailableToolIdentifier {
  id: string;
  name: string;
  createdAtUnixSecs: number;
  accessLevel: DependentAvailableToolIdentifierAccessLevel;
}
/**
 * zurg schema for the DependentAvailableToolIdentifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dependentAvailableToolIdentifier: core.serialization.Schema<
  any,
  DependentAvailableToolIdentifier
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string(),
  createdAtUnixSecs: core.serialization.property(
    'created_at_unix_secs',
    core.serialization.number(),
  ),
  accessLevel: core.serialization.property(
    'access_level',
    core.serialization.lazy(() => dependentAvailableToolIdentifierAccessLevel),
  ),
});
export const dependentAvailableToolIdentifierResponse = dependentAvailableToolIdentifier;
export const dependentAvailableToolIdentifierRequest = dependentAvailableToolIdentifier;
