import { CountryCode } from '../../../../../../types/CountryCode';
import {
  ReceptionUpdateAgentInfoRequestCurrency,
  receptionUpdateAgentInfoRequestCurrency,
} from '../../types/ReceptionUpdateAgentInfoRequestCurrency';
import { WorkingHours, workingHours } from '../../../../../../types/WorkingHours';
import { ToolCallSoundType, toolCallSoundType } from '../../../../../../types/ToolCallSoundType';

export interface ReceptionUpdateAgentInfoRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Name of the business. */
  businessName?: string;
  /** ISO 3166-1 alpha-2 country code where the business is based (e.g. 'US', 'PL', 'DE'). */
  businessCountry?: CountryCode;
  /** What the business does, given to the receptionist. */
  businessDescription?: string;
  /** IANA timezone of the business. */
  timezone?: string;
  /** Currency code for all prices (ISO 4217) */
  currency?: ReceptionUpdateAgentInfoRequestCurrency;
  operatingHours?: WorkingHours;
  /** Ambient sound played while any receptionist runs a tool (e.g. checking availability or looking up a client), filling the silence callers would otherwise hear. One sound for the whole workspace, because custom webhook and MCP tools are shared by every receptionist. Off when null. */
  toolCallSound?: ToolCallSoundType;
}
