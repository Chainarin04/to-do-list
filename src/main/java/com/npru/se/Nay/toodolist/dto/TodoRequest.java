package com.npru.se.Nay.toodolist.dto;

import io.swagger.v3.oas.annotations.media.Schema;

@Schema(description = "Todo request object")
public class TodoRequest {
    
    @Schema(description = "Title of the todo", example = "Buy groceries", required = true)
    private String title;
    
    @Schema(description = "Description of the todo", example = "Buy milk, eggs, and bread")
    private String description;
    
    @Schema(description = "Completion status", example = "false")
    private Boolean completed;
    
    // Constructors
    public TodoRequest() {}
    
    public TodoRequest(String title, String description, Boolean completed) {
        this.title = title;
        this.description = description;
        this.completed = completed;
    }
    
    // Getters and Setters
    public String getTitle() {
        return title;
    }
    
    public void setTitle(String title) {
        this.title = title;
    }
    
    public String getDescription() {
        return description;
    }
    
    public void setDescription(String description) {
        this.description = description;
    }
    
    public Boolean getCompleted() {
        return completed;
    }
    
    public void setCompleted(Boolean completed) {
        this.completed = completed;
    }
}
