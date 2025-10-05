package com.example.schoolmanagementbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.example.schoolmanagementbackend.model.id.UploadsId;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "uploads")
public class Uploads {
    @EmbeddedId
    private UploadsId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("teacherId")
    @JoinColumn(name = "t_id")
    private Teacher teacher;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("courseMaterialId")
    @JoinColumn(name = "c_id")
    private CourseMaterial courseMaterial;
}