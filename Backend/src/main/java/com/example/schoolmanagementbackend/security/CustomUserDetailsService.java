package com.example.schoolmanagementbackend.security;

import com.example.schoolmanagementbackend.repository.StudentRepository;
import com.example.schoolmanagementbackend.repository.TeacherRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service // MUST be annotated as a Service
public class CustomUserDetailsService implements UserDetailsService {

    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;

    public CustomUserDetailsService(StudentRepository studentRepository, TeacherRepository teacherRepository) {
        this.studentRepository = studentRepository;
        this.teacherRepository = teacherRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        // 1. Try to load from Student table
        return studentRepository.findByEmail(email)
                .map(student -> new org.springframework.security.core.userdetails.User(
                        student.getEmail(),
                        student.getPassword(),
                        // Add authorities/roles here if needed (e.g., "ROLE_STUDENT")
                        Collections.emptyList()))
                .orElseGet(() -> 
                    // 2. If not found, try to load from Teacher table
                    teacherRepository.findByEmail(email)
                            .map(teacher -> new org.springframework.security.core.userdetails.User(
                                    teacher.getEmail(),
                                    teacher.getPassword(),
                                    // Add authorities/roles here if needed (e.g., "ROLE_TEACHER")
                                    Collections.emptyList()))
                            .orElseThrow(() -> 
                                    new UsernameNotFoundException("User not found with email: " + email))
                );
    }
}