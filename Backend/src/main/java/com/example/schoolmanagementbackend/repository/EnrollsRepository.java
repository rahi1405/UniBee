package com.example.schoolmanagementbackend.repository;

import com.example.schoolmanagementbackend.model.Enrolls;
import com.example.schoolmanagementbackend.model.id.EnrollsId;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnrollsRepository extends JpaRepository<Enrolls, EnrollsId> {}