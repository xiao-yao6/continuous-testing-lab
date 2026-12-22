package edu.example.registration.repository;

import edu.example.registration.model.Registration;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {
    boolean existsByIdCard(String idCard);
    Optional<Registration> findByRegistrationNo(String registrationNo);
    long countBySessionId(String sessionId);
}
