package com.example.schoolmanagementbackend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data // Generates getters (getDd()), setters, toString, equals, and hashCode
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "department")
public class Department {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long dd; // <-- This field name must match the getter (getDd()) used in AuthService

    @Column(name = "name", nullable = false, unique = true)
    private String name;

    // Optional: You can add constructors or methods here if needed
}