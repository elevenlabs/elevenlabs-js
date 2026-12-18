import * as core from '../../core';
import {
  PlainPlatformMetadata as _PlainPlatformMetadata,
  plainPlatformMetadata,
} from './PlainPlatformMetadata';
import {
  ZendeskPlatformMetadata as _ZendeskPlatformMetadata,
  zendeskPlatformMetadata,
} from './ZendeskPlatformMetadata';
import {
  SlackPlatformMetadata as _SlackPlatformMetadata,
  slackPlatformMetadata,
} from './SlackPlatformMetadata';

export type AsyncConversationMetadataPlatformMetadata =
  | AsyncConversationMetadataPlatformMetadata.PlainIntegration
  | AsyncConversationMetadataPlatformMetadata.ZendeskIntegration
  | AsyncConversationMetadataPlatformMetadata.SlackIntegration;

export namespace AsyncConversationMetadataPlatformMetadata {
  export interface PlainIntegration extends _PlainPlatformMetadata {
    conversationInitiationSource: 'plain_integration';
  }
  export interface ZendeskIntegration extends _ZendeskPlatformMetadata {
    conversationInitiationSource: 'zendesk_integration';
  }
  export interface SlackIntegration extends _SlackPlatformMetadata {
    conversationInitiationSource: 'slack_integration';
  }
}

export const asyncConversationMetadataPlatformMetadata: core.serialization.Schema<
  any,
  AsyncConversationMetadataPlatformMetadata
> = core.serialization.union(
  core.serialization.discriminant('conversationInitiationSource', 'conversation_initiation_source'),
  {
    plain_integration: core.serialization.lazyObject(
      () => plainPlatformMetadata as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    zendesk_integration: core.serialization.lazyObject(
      () => zendeskPlatformMetadata as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    slack_integration: core.serialization.lazyObject(
      () => slackPlatformMetadata as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  },
);
export const asyncConversationMetadataPlatformMetadataResponse =
  asyncConversationMetadataPlatformMetadata;
export const asyncConversationMetadataPlatformMetadataRequest =
  asyncConversationMetadataPlatformMetadata;
