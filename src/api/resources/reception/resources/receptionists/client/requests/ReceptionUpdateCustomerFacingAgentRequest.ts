import {
  ReceptionCustomerFacingConfigPatch,
  receptionCustomerFacingConfigPatch,
} from '../../../../../../types/ReceptionCustomerFacingConfigPatch';
import {
  ReceptionWidgetAppearance,
  receptionWidgetAppearance,
} from '../../../../../../types/ReceptionWidgetAppearance';

export interface ReceptionUpdateCustomerFacingAgentRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Receptionist settings to change; omitted settings keep their value. */
  config?: ReceptionCustomerFacingConfigPatch;
  /** New display name for the receptionist. */
  name?: string;
  /** New website widget appearance. */
  widget?: ReceptionWidgetAppearance;
}
