package com.careerflow.service;

import com.careerflow.dto.ApplicationRequest;
import com.careerflow.model.Application;
import com.careerflow.model.ApplicationStatus;
import com.careerflow.model.Company;
import com.careerflow.model.Student;
import com.careerflow.repository.ApplicationRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final StudentService studentService;
    private final CompanyService companyService;

    public ApplicationService(ApplicationRepository applicationRepository,
                               StudentService studentService,
                               CompanyService companyService) {
        this.applicationRepository = applicationRepository;
        this.studentService = studentService;
        this.companyService = companyService;
    }

    public Application applyToCompany(ApplicationRequest request) {
        Student student = studentService.getStudentById(request.getStudentId());
        Company company = companyService.getCompanyById(request.getCompanyId());

        // Business rule: CGPA must meet minimum requirement
        if (student.getCgpa() < company.getMinCgpa()) {
            throw new RuntimeException(
                "Student CGPA " + student.getCgpa() + " is below the required " + company.getMinCgpa()
            );
        }

        // Business rule: branch must be eligible
        if (!company.getEligibleBranches().contains(student.getBranch())) {
            throw new RuntimeException(
                "Branch " + student.getBranch() + " is not eligible for this company."
            );
        }

        // Prevent duplicate applications
        if (applicationRepository.existsByStudentIdAndCompanyId(student.getId(), company.getId())) {
            throw new RuntimeException("Student has already applied to this company.");
        }

        Application application = new Application();
        application.setStudent(student);
        application.setCompany(company);
        application.setStatus(ApplicationStatus.APPLIED);

        return applicationRepository.save(application);
    }

    public List<Application> getApplicationsByStudent(Long studentId) {
        return applicationRepository.findByStudentId(studentId);
    }

    public List<Application> getAllApplications() {
        return applicationRepository.findAll();
    }

    public Application updateStatus(Long applicationId, ApplicationStatus status) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found with id: " + applicationId));
        application.setStatus(status);
        return applicationRepository.save(application);
    }
}
