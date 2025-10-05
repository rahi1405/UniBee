package com.example.schoolmanagementbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.example.schoolmanagementbackend.model.id.ProvidesId;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "provides")
public class Provides {
    @EmbeddedId
    private ProvidesId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("teacherId")
    @JoinColumn(name = "t_id")
    private Teacher teacher;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("materialTypeId")
    @JoinColumn(name = "mat_id")
    private CourseMaterialsType materialType;
}