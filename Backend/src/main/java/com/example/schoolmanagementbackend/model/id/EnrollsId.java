package com.example.schoolmanagementbackend.model.id;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.EqualsAndHashCode; // Crucial import
import java.io.Serializable; // Crucial import

@Data
@NoArgsConstructor
@AllArgsConstructor
@Embeddable
@EqualsAndHashCode // CRITICAL for JPA
public class EnrollsId implements Serializable { // CRITICAL for JPA
    
    // These field names must match the @MapsId strings in Enrolls.java
    @Column(name = "s_id")
    private Long studentId;

    @Column(name = "course_code")
    private String courseCode;
}