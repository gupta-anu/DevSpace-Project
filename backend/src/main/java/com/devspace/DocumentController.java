package com.devspace;

import com.devspace.model.Document;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/api/documents")
public class DocumentController {

    // 1. REST API: to draft new  document/TRD draft
    @PostMapping("/create")
    public Document createDocument(@RequestBody Document doc) {
        doc.setUpdatedAt(LocalDateTime.now());
    
        return doc; 
    }

    // 2. WebSocket:To handle Real-time dynamic document editing
    @MessageMapping("/edit-document")
    @SendTo("/topic/live-updates")
    public Document handleLiveEditing(Document incomingUpdate) {
        incomingUpdate.setUpdatedAt(LocalDateTime.now());
        
        return incomingUpdate;
    }
}
