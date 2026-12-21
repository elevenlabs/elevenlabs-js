import {
  ReceptionServiceKind,
  receptionServiceKind,
} from '../../../../../../types/ReceptionServiceKind';

export interface ListServicesRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Only services this staff member performs. */
  staffId?: string;
  /** Only services that book this asset. */
  assetId?: string;
  /** Only active (`true`) or inactive (`false`) services. */
  isActive?: boolean;
  /** Only services of this kind. */
  kind?: ReceptionServiceKind;
}
