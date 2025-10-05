package com.example.schoolmanagementbackend.repository;

import com.example.schoolmanagementbackend.model.Notification;
import org.springframework.data.jpa.repository.JpaRepository;

public interface NotificationRepository extends JpaRepository<Notification, Long> {}