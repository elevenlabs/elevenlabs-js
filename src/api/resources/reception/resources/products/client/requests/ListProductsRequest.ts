export interface ListProductsRequest {
  /** The customer workspace a reseller's API key acts on. */
  xiWorkspaceId: string;
  /** Only products filed under the group with this label. */
  group?: string;
  /** Only active (`true`) or inactive (`false`) products. */
  isActive?: boolean;
}
