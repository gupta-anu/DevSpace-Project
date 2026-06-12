package com.devspace;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "documents")
public class Document {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String content;

    private String workspaceId;
    
    //basic role for Role-Based Access Control (RBAC)
    private String allowedRole; 

    private LocalDateTime updatedAt;

    // Constructors
    public Document() {}

    public Document(String title, String content, String workspaceId, String allowedRole) {
        this.title = title;
        this.content = content;
        this.workspaceId = workspaceId;
        this.allowedRole = allowedRole;
        this.updatedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public String getWorkspaceId() { return workspaceId; }
    public void setWorkspaceId(String workspaceId) { this.workspaceId = workspaceId; }
    public String getAllowedRole() { return allowedRole; }
    public void setAllowedRole(String allowedRole) { this.allowedRole = allowedRole; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}