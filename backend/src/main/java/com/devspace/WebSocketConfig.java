package com.devspace;

import org.springframework.context.annotation.Configuration;
import org.springframework.messaging.simp.config.MessageBrokerRegistry;
import org.springframework.web.socket.config.annotation.*;

@Configuration
@EnableWebSocketMessageBroker
public class WebSocketConfig implements WebSocketMessageBrokerConfigurer {

    @Override
    public void configureMessageBroker(MessageBrokerRegistry config) {
        // Client subscribes to this destination to receive live updates in real-time
        config.enableSimpleBroker("/topic");
       // Configure the destination prefix for messages bound for methods annotated with @MessageMapping
        config.setApplicationDestinationPrefixes("/app");
    }

    @Override
    public void registerStompEndpoints(StompEndpointRegistry registry) {
       // Endpoint used by the frontend to initiate the WebSocket handshake and connect
        registry.addEndpoint("/ws-devspace").setAllowedOrigins("*").withSockJS();
    }
}