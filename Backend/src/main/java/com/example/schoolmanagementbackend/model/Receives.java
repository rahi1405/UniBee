package com.example.schoolmanagementbackend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import com.example.schoolmanagementbackend.model.id.ReceivesId;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@Table(name = "receives")
public class Receives {
    @EmbeddedId
    private ReceivesId id;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("teacherId")
    @JoinColumn(name = "t_id")
    private Teacher teacher;

    @ManyToOne(fetch = FetchType.LAZY)
    @MapsId("notificationId")
    @JoinColumn(name = "not_id")
    private Notification notification;
}