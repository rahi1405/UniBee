package com.example.schoolmanagementbackend.repository;

import com.example.schoolmanagementbackend.model.Department;
import org.springframework.data.jpa.repository.JpaRepository;

public interface DepartmentRepository extends JpaRepository<Department, Long> {}