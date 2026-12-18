import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import {
  templateRunCreateRequestRequest,
  templateRunCreateRequestResponse,
} from '../../../../../../../../api/resources/flows/resources/templates/resources/runs/types/TemplateRunCreateRequest';
import type { TemplateRunInput } from '../../../../../../../types/TemplateRunInput';
import type { WebhookTarget } from '../../../../../../../types/WebhookTarget';

export const TemplateRunCreateRequest: core.serialization.Schema<
  TemplateRunCreateRequest.Raw,
  ElevenLabs.flows.templates.runs.TemplateRunCreateRequest
> = templateRunCreateRequestResponse;

export declare namespace TemplateRunCreateRequest {
  export interface Raw {
    inputs: Record<string, TemplateRunInput.Raw>;
    version_id?: string | null;
    webhook?: WebhookTarget.Raw | null;
  }
}
