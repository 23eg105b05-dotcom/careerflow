package com.careerflow.repository;

import com.careerflow.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {

    // Get all applications for a specific student
    List<Application> findByStudentId(Long studentId);

    // Check if student already applied to a company
    boolean existsByStudentIdAndCompanyId(Long studentId, Long companyId);
}
