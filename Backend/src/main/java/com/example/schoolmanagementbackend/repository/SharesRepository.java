package com.example.schoolmanagementbackend.repository;

import com.example.schoolmanagementbackend.model.Shares;
import com.example.schoolmanagementbackend.model.id.SharesId;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SharesRepository extends JpaRepository<Shares, SharesId> {}