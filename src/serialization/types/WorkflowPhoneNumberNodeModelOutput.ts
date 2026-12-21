import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowPhoneNumberNodeModelOutputRequest,
  workflowPhoneNumberNodeModelOutputResponse,
} from '../../api/types/WorkflowPhoneNumberNodeModelOutput';
import type { PositionOutput } from './PositionOutput';
import type { TransferTypeEnum } from './TransferTypeEnum';
import type { UuiTransferConfig } from './UuiTransferConfig';
import type { WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem } from './WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem';
import type { WorkflowPhoneNumberNodeModelOutputPostDialDigits } from './WorkflowPhoneNumberNodeModelOutputPostDialDigits';
import type { WorkflowPhoneNumberNodeModelOutputProviderConfigsItem } from './WorkflowPhoneNumberNodeModelOutputProviderConfigsItem';
import type { WorkflowPhoneNumberNodeModelOutputTransferDestination } from './WorkflowPhoneNumberNodeModelOutputTransferDestination';
import type { WorkflowPhoneNumberNodeModelOutputType } from './WorkflowPhoneNumberNodeModelOutputType';

export const WorkflowPhoneNumberNodeModelOutput: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelOutput.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelOutput
> = workflowPhoneNumberNodeModelOutputResponse as unknown as core.serialization.Schema<
  WorkflowPhoneNumberNodeModelOutput.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelOutput
>;

export declare namespace WorkflowPhoneNumberNodeModelOutput {
  export interface Raw {
    custom_sip_headers: WorkflowPhoneNumberNodeModelOutputCustomSipHeadersItem.Raw[];
    transfer_destination: WorkflowPhoneNumberNodeModelOutputTransferDestination.Raw;
    transfer_type: TransferTypeEnum.Raw;
    sip_refer_play_dialtone: boolean;
    uui: UuiTransferConfig.Raw | null;
    post_dial_digits: WorkflowPhoneNumberNodeModelOutputPostDialDigits.Raw | null;
    type: WorkflowPhoneNumberNodeModelOutputType.Raw;
    label: string | null;
    position: PositionOutput.Raw;
    edge_order: string[];
    provider_configs: WorkflowPhoneNumberNodeModelOutputProviderConfigsItem.Raw[];
  }
}
