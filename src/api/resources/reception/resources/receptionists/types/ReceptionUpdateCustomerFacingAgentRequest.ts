import * as core from '../../../../../../core';
import {
  ReceptionCustomerFacingConfigPatch,
  receptionCustomerFacingConfigPatch,
} from '../../../../../types/ReceptionCustomerFacingConfigPatch';
import {
  ReceptionWidgetAppearance,
  receptionWidgetAppearance,
} from '../../../../../types/ReceptionWidgetAppearance';
import { ReceptionUpdateCustomerFacingAgentRequest } from '../client/requests/ReceptionUpdateCustomerFacingAgentRequest';

export type { ReceptionUpdateCustomerFacingAgentRequest };
/**
 * zurg schema for the ReceptionUpdateCustomerFacingAgentRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionUpdateCustomerFacingAgentRequest = core.serialization.object({
  config: core.serialization.lazy(() => receptionCustomerFacingConfigPatch).optional(),
  name: core.serialization.string().optional(),
  widget: core.serialization.lazy(() => receptionWidgetAppearance).optional(),
});
export const receptionUpdateCustomerFacingAgentRequestResponse =
  receptionUpdateCustomerFacingAgentRequest;
export const receptionUpdateCustomerFacingAgentRequestRequest =
  receptionUpdateCustomerFacingAgentRequest;
