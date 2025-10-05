package com.example.schoolmanagementbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.example.schoolmanagementbackend.model.id.EnrollsId;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "enrolls")
public class Enrolls {
    @EmbeddedId
    private EnrollsId id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("studentId")
    @JoinColumn(name = "s_id")
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("courseCode")
    @JoinColumn(name = "course_code")
    private Course course;
}