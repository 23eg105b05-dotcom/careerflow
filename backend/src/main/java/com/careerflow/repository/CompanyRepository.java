package com.careerflow.repository;

import com.careerflow.model.Company;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Long> {

    /**
     * Find companies where student's CGPA meets the minimum requirement
     * and the student's branch is in the eligible branches list.
     */
    @Query("SELECT c FROM Company c WHERE c.minCgpa <= :cgpa AND c.eligibleBranches LIKE %:branch%")
    List<Company> findEligibleCompanies(@Param("cgpa") Double cgpa, @Param("branch") String branch);
}
