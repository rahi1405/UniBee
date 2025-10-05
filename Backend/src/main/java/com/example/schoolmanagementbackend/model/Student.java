package com.example.schoolmanagementbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
// ... other imports

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "student")
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "s_id")
    private Long sId; // S_ID

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "email", unique = true, nullable = false)
    private String email; // Used for login username

    @Column(name = "password", nullable = false)
    private String password; // NEW: Added for security

    @Column(name = "level")
    private String level;

    @Column(name = "term")
    private String term;

    // Relationship to Department
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "d_id", nullable = false)
    private Department department;
    
    // Created_at, Updated_at, etc. omitted for brevity, but should be included.
}