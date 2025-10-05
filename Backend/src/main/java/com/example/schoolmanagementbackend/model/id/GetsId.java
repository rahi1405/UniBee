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
public class GetsId implements Serializable {
    @Column(name = "s_id")
    private Long studentId;

    @Column(name = "no_id")
    private Long noticeId;
}