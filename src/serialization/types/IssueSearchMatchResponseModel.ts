import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  issueSearchMatchResponseModelRequest,
  issueSearchMatchResponseModelResponse,
} from '../../api/types/IssueSearchMatchResponseModel';
import type { IssueSearchMatchField } from './IssueSearchMatchField';

export const IssueSearchMatchResponseModel: core.serialization.Schema<
  IssueSearchMatchResponseModel.Raw,
  ElevenLabs.IssueSearchMatchResponseModel
> = issueSearchMatchResponseModelResponse;

export declare namespace IssueSearchMatchResponseModel {
  export interface Raw {
    field: IssueSearchMatchField.Raw;
    snippet: string;
    highlight_start: number;
    highlight_end: number;
    turn_index?: number | null;
  }
}
