package com.example.schoolmanagementbackend.controller;

import com.example.schoolmanagementbackend.model.Student;
import com.example.schoolmanagementbackend.model.Teacher;
import com.example.schoolmanagementbackend.payload.JwtAuthResponse;
import com.example.schoolmanagementbackend.payload.LoginDto;
import com.example.schoolmanagementbackend.service.AuthService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    // --- Student Endpoints ---

    // POST /api/auth/student/login
    @PostMapping("/student/login")
    public ResponseEntity<JwtAuthResponse> studentLogin(@RequestBody LoginDto loginDto){
        String token = authService.loginStudent(loginDto);
        return ResponseEntity.ok(new JwtAuthResponse(token));
    }

    // POST /api/auth/student/signup
    // NOTE: This endpoint requires the request body to contain the necessary fields (name, email, password, department, etc.)
    @PostMapping("/student/signup")
    public ResponseEntity<String> studentSignup(@RequestBody Student student){
        String response = authService.registerStudent(student);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
    
    // --- Teacher Endpoints ---

    // POST /api/auth/teacher/login
    @PostMapping("/teacher/login")
    public ResponseEntity<JwtAuthResponse> teacherLogin(@RequestBody LoginDto loginDto){
        String token = authService.loginTeacher(loginDto);
        return ResponseEntity.ok(new JwtAuthResponse(token));
    }
    
    // POST /api/auth/teacher/signup
    @PostMapping("/teacher/signup")
    public ResponseEntity<String> teacherSignup(@RequestBody Teacher teacher){
        String response = authService.registerTeacher(teacher);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
}