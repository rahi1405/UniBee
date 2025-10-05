package com.example.schoolmanagementbackend.model;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Entity @Data @NoArgsConstructor @AllArgsConstructor
@Table(name = "notification")
public class Notification {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "n_id")
    private Long nId; 
    private String message;
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    @Column(name = "notification_type")
    private String notificationType;
}