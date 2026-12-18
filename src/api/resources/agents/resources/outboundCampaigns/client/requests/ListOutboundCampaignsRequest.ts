import { CampaignStatus, campaignStatus } from '../../../../../../types/CampaignStatus';
import { OutboundChannel, outboundChannel } from '../../../../../../types/OutboundChannel';
import {
  ListOutboundCampaignsRequestMode,
  listOutboundCampaignsRequestMode,
} from '../../types/ListOutboundCampaignsRequestMode';

export interface ListOutboundCampaignsRequest {
  /** How many items to return at most. */
  pageSize?: number;
  /** Only campaigns in one of these statuses. */
  status?: CampaignStatus | CampaignStatus[];
  /** Only campaigns run by this agent. */
  agentId?: string;
  /** Only campaigns on this channel. */
  channel?: OutboundChannel;
  /** Only voice or only message campaigns. */
  mode?: ListOutboundCampaignsRequestMode;
  /** Only campaigns whose name contains this text, or whose ID is exactly this text. */
  search?: string;
  /** Used for fetching next page. Cursor is returned in the response. */
  cursor?: string;
}
