package com.example.schoolmanagementbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.example.schoolmanagementbackend.model.id.GetsId;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "gets")
public class Gets {
    @EmbeddedId
    private GetsId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("studentId")
    @JoinColumn(name = "s_id")
    private Student student;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("noticeId")
    @JoinColumn(name = "no_id")
    private Notice notice;
}