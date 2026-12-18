import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  workflowPhoneNumberNodeModelInputRequest,
  workflowPhoneNumberNodeModelInputResponse,
} from '../../api/types/WorkflowPhoneNumberNodeModelInput';
import type { PositionInput } from './PositionInput';
import type { TransferTypeEnum } from './TransferTypeEnum';
import type { UuiTransferConfig } from './UuiTransferConfig';
import type { WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem } from './WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem';
import type { WorkflowPhoneNumberNodeModelInputPostDialDigits } from './WorkflowPhoneNumberNodeModelInputPostDialDigits';
import type { WorkflowPhoneNumberNodeModelInputProviderConfigsItem } from './WorkflowPhoneNumberNodeModelInputProviderConfigsItem';
import type { WorkflowPhoneNumberNodeModelInputTransferDestination } from './WorkflowPhoneNumberNodeModelInputTransferDestination';

export const WorkflowPhoneNumberNodeModelInput: core.serialization.Schema<
  WorkflowPhoneNumberNodeModelInput.Raw,
  ElevenLabs.WorkflowPhoneNumberNodeModelInput
> = workflowPhoneNumberNodeModelInputResponse;

export declare namespace WorkflowPhoneNumberNodeModelInput {
  export interface Raw {
    custom_sip_headers?: WorkflowPhoneNumberNodeModelInputCustomSipHeadersItem.Raw[] | null;
    transfer_destination: WorkflowPhoneNumberNodeModelInputTransferDestination.Raw;
    transfer_type?: TransferTypeEnum.Raw | null;
    sip_refer_play_dialtone?: boolean | null;
    uui?: UuiTransferConfig.Raw | null;
    post_dial_digits?: WorkflowPhoneNumberNodeModelInputPostDialDigits.Raw | null;
    label?: string | null;
    position?: PositionInput.Raw | null;
    edge_order?: string[] | null;
    provider_configs?: WorkflowPhoneNumberNodeModelInputProviderConfigsItem.Raw[] | null;
  }
}
