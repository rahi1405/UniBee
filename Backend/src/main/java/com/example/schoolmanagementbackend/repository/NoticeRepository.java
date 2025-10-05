package com.example.schoolmanagementbackend.repository;

import com.example.schoolmanagementbackend.model.Notice;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NoticeRepository extends JpaRepository<Notice, Long> {}