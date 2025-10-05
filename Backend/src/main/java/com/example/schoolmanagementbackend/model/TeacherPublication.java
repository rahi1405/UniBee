package com.example.schoolmanagementbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Data @NoArgsConstructor @AllArgsConstructor
@Table(name = "teacher_publications")
public class TeacherPublication {

    // Composite Key Setup (Using both T_ID and Publication as key components)
    // NOTE: For simplicity, we use a single ID field and map the relationship.
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id; 

    private String publication; 

    // Relationship to Teacher (T_ID)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "t_id", nullable = false)
    private Teacher teacher;
}