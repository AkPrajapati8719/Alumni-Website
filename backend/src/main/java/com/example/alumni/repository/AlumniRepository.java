package com.example.alumni.repository;
import com.example.alumni.model.AlumniProfile;
import org.springframework.data.jpa.repository.JpaRepository;
public interface AlumniRepository extends JpaRepository<AlumniProfile, Long>{}