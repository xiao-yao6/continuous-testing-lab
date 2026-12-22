package edu.example.registration.repository;

import edu.example.registration.model.CourseSession;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseSessionRepository extends JpaRepository<CourseSession, String> {
}
