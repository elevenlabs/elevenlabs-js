import { StrippedStr } from '../../../../../../../../types/StrippedStr';

export interface ReceptionCreateProcedureRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  name: StrippedStr;
  trigger: StrippedStr;
  /** Step-by-step instructions, as markdown. */
  body?: string;
}
