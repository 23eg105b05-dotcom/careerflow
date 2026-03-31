package com.careerflow.controller;

import com.careerflow.dto.ApplicationRequest;
import com.careerflow.dto.StatusUpdateRequest;
import com.careerflow.model.Application;
import com.careerflow.service.ApplicationService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping
    public ResponseEntity<Application> applyToCompany(@RequestBody ApplicationRequest request) {
        return ResponseEntity.ok(applicationService.applyToCompany(request));
    }

    @GetMapping("/student/{id}")
    public ResponseEntity<List<Application>> getApplicationsByStudent(@PathVariable Long id) {
        return ResponseEntity.ok(applicationService.getApplicationsByStudent(id));
    }

    @GetMapping
    public ResponseEntity<List<Application>> getAllApplications() {
        return ResponseEntity.ok(applicationService.getAllApplications());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Application> updateStatus(
            @PathVariable Long id,
            @RequestBody StatusUpdateRequest request) {
        return ResponseEntity.ok(applicationService.updateStatus(id, request.getStatus()));
    }
}
