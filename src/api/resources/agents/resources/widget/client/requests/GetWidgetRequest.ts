export interface GetWidgetRequest {
  /** An expiring token that enables a websocket conversation to start. These can be generated for an agent using the /v1/convai/conversation/get_signed_url endpoint */
  conversationSignature?: string;
}
