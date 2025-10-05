package com.example.schoolmanagementbackend.model.id;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.io.Serializable;
import lombok.EqualsAndHashCode;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Embeddable
@EqualsAndHashCode
public class ReceivesId implements Serializable {
    @Column(name = "t_id")
    private Long teacherId;

    @Column(name = "not_id")
    private Long notificationId;
}