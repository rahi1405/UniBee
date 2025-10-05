package com.example.schoolmanagementbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import java.time.LocalDateTime;

@Entity
@Data @NoArgsConstructor @AllArgsConstructor
@Table(name = "course_materials")
public class CourseMaterial {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "c_id")
    private Long cId; // Primary Key

    private String title;
    private String content;
    private String level;
    private String term;
    @Column(name = "file_url")
    private String fileUrl;
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    @Column(name = "uploaded_by")
    private String uploadedBy; // Could reference a student/teacher ID
    
    // Relationship to CourseMaterialsType (Mat_ID)
    // NOTE: We assume CourseMaterialsType is a simple lookup table.
}