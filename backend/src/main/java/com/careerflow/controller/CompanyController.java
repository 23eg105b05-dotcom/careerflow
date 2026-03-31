package com.careerflow.controller;

import com.careerflow.model.Company;
import com.careerflow.service.CompanyService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/companies")
public class CompanyController {

    private final CompanyService companyService;

    public CompanyController(CompanyService companyService) {
        this.companyService = companyService;
    }

    @PostMapping
    public ResponseEntity<Company> addCompany(@RequestBody Company company) {
        return ResponseEntity.ok(companyService.addCompany(company));
    }

    @GetMapping
    public ResponseEntity<List<Company>> getAllCompanies() {
        return ResponseEntity.ok(companyService.getAllCompanies());
    }

    @GetMapping("/eligible/{cgpa}/{branch}")
    public ResponseEntity<List<Company>> getEligibleCompanies(
            @PathVariable Double cgpa,
            @PathVariable String branch) {
        return ResponseEntity.ok(companyService.getEligibleCompanies(cgpa, branch));
    }
}
