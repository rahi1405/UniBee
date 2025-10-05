package com.example.schoolmanagementbackend.model;
import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity @Data @NoArgsConstructor @AllArgsConstructor
@Table(name = "course_materials_type")
public class CourseMaterialsType {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "mat_id")
    private Long matId; 
    @Column(name = "type_name", unique = true, nullable = false)
    private String typeName;
}