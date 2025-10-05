package com.example.schoolmanagementbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Data @NoArgsConstructor @AllArgsConstructor
@Table(name = "course")
public class Course {

    @Id
    @Column(name = "course_code", unique = true, nullable = false)
    private String courseCode; // Primary Key

    private String title;
    private String level;
    private String term;

    // Relationship to Department (D_ID)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "d_id", nullable = false)
    private Department department;
}