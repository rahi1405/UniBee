package com.example.schoolmanagementbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.example.schoolmanagementbackend.model.id.SharesId;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "shares")
public class Shares {
    @EmbeddedId
    private SharesId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("courseMaterialId")
    @JoinColumn(name = "c_id")
    private CourseMaterial courseMaterial;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("studentId")
    @JoinColumn(name = "s_id")
    private Student student;
}