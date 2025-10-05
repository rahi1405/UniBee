package com.example.schoolmanagementbackend.service;

import com.example.schoolmanagementbackend.model.Course;
import com.example.schoolmanagementbackend.repository.CourseRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class CourseService {
    private final CourseRepository courseRepository;

    public CourseService(CourseRepository courseRepository) {
        this.courseRepository = courseRepository;
    }

    // CREATE
    public Course createCourse(Course course) {
        return courseRepository.save(course);
    }
    
    // READ ALL
    public List<Course> getAllCourses() {
        return courseRepository.findAll();
    }
}