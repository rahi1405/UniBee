package com.example.schoolmanagementbackend.service;

import com.example.schoolmanagementbackend.model.Department;
import com.example.schoolmanagementbackend.model.Student;
import com.example.schoolmanagementbackend.model.Teacher;
import com.example.schoolmanagementbackend.payload.LoginDto;
import com.example.schoolmanagementbackend.repository.DepartmentRepository;
import com.example.schoolmanagementbackend.repository.StudentRepository;
import com.example.schoolmanagementbackend.repository.TeacherRepository;
import com.example.schoolmanagementbackend.security.JwtTokenProvider;
import org.springframework.context.annotation.Lazy; 
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {

    private final StudentRepository studentRepository;
    private final TeacherRepository teacherRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final DepartmentRepository departmentRepository;

    public AuthService(StudentRepository studentRepository, TeacherRepository teacherRepository, 
                       PasswordEncoder passwordEncoder, 
                       @Lazy JwtTokenProvider jwtTokenProvider, // <-- FIX: @Lazy breaks the dependency cycle
                       DepartmentRepository departmentRepository) { 
        this.studentRepository = studentRepository;
        this.teacherRepository = teacherRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
        this.departmentRepository = departmentRepository;
    }
    
    
    public String loginStudent(LoginDto loginDto) {
        Student student = studentRepository.findByEmail(loginDto.getEmail())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid student credentials."));

        if (!passwordEncoder.matches(loginDto.getPassword(), student.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid student credentials.");
        }
        
        return jwtTokenProvider.generateToken(student.getEmail(), "STUDENT");
    }

    public String loginTeacher(LoginDto loginDto) {
        Teacher teacher = teacherRepository.findByEmail(loginDto.getEmail())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid teacher credentials."));

        if (!passwordEncoder.matches(loginDto.getPassword(), teacher.getPassword())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid teacher credentials.");
        }

        return jwtTokenProvider.generateToken(teacher.getEmail(), "TEACHER");
    }
    

    public String registerStudent(Student student) {
        if (studentRepository.findByEmail(student.getEmail()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Student email already exists!");
        }

  
        Department dept = departmentRepository.findById(student.getDepartment().getDd())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid Department ID."));
            
      
        student.setDepartment(dept);
        student.setPassword(passwordEncoder.encode(student.getPassword()));
        studentRepository.save(student);
        return "Student registered successfully!";
    }

  
    public String registerTeacher(Teacher teacher) {
        if (teacherRepository.findByEmail(teacher.getEmail()).isPresent()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Teacher email already exists!");
        }

        Department dept = departmentRepository.findById(teacher.getDepartment().getDd())
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid Department ID."));

        teacher.setDepartment(dept);
        teacher.setPassword(passwordEncoder.encode(teacher.getPassword()));
        teacherRepository.save(teacher);
        return "Teacher registered successfully!";
    }
}