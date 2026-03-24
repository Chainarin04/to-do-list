package com.npru.se.Nay.toodolist.controller;

import com.npru.se.Nay.toodolist.dto.TodoRequest;
import com.npru.se.Nay.toodolist.model.Todo;
import com.npru.se.Nay.toodolist.service.TodoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "*")
@Tag(name = "Todo", description = "Todo management APIs")
public class TodoController {
    
    @Autowired
    private TodoService todoService;
    
    @GetMapping
    @Operation(summary = "Get all todos", description = "Retrieve all todos from the database")
    public ResponseEntity<List<Todo>> getAllTodos() {
        return ResponseEntity.ok(todoService.getAllTodos());
    }
    
    @GetMapping("/{id}")
    @Operation(summary = "Get todo by ID", description = "Retrieve a specific todo by its ID")
    public ResponseEntity<Todo> getTodoById(
            @Parameter(description = "ID of the todo to retrieve") @PathVariable Long id) {
        return todoService.getTodoById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @GetMapping("/status/{completed}")
    @Operation(summary = "Get todos by status", description = "Retrieve todos filtered by completion status")
    public ResponseEntity<List<Todo>> getTodosByStatus(
            @Parameter(description = "Completion status (true/false)") @PathVariable Boolean completed) {
        return ResponseEntity.ok(todoService.getTodosByStatus(completed));
    }
    
    @PostMapping
    @Operation(summary = "Create a new todo", description = "Create a new todo item")
    public ResponseEntity<Todo> createTodo(@RequestBody TodoRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(todoService.createTodo(request));
    }
    
    @PutMapping("/{id}")
    @Operation(summary = "Update a todo", description = "Update an existing todo by its ID")
    public ResponseEntity<Todo> updateTodo(
            @Parameter(description = "ID of the todo to update") @PathVariable Long id,
            @RequestBody TodoRequest request) {
        try {
            return ResponseEntity.ok(todoService.updateTodo(id, request));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/{id}")
    @Operation(summary = "Delete a todo", description = "Delete a todo by its ID")
    public ResponseEntity<Void> deleteTodo(
            @Parameter(description = "ID of the todo to delete") @PathVariable Long id) {
        todoService.deleteTodo(id);
        return ResponseEntity.noContent().build();
    }
}
