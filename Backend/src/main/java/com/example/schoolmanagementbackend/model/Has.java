package com.example.schoolmanagementbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.example.schoolmanagementbackend.model.id.HasId;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "has")
public class Has {
    @EmbeddedId
    private HasId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("courseMaterialId")
    @JoinColumn(name = "c_id")
    private CourseMaterial courseMaterial;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("courseCode")
    @JoinColumn(name = "course_code")
    private Course course;
}