package edu.example.registration.service;

import edu.example.registration.model.CourseSession;
import edu.example.registration.model.Registration;
import edu.example.registration.repository.CourseSessionRepository;
import edu.example.registration.repository.RegistrationRepository;
import edu.example.registration.web.RegistrationForm;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class RegistrationService {
    private final RegistrationRepository registrationRepository;
    private final CourseSessionRepository sessionRepository;

    public RegistrationService(RegistrationRepository registrationRepository,
                               CourseSessionRepository sessionRepository) {
        this.registrationRepository = registrationRepository;
        this.sessionRepository = sessionRepository;
    }

    @Transactional
    public synchronized Registration register(RegistrationForm form) {
        if (registrationRepository.existsByIdCard(form.getIdCard())) {
            throw new DuplicateRegistrationException();
        }

        CourseSession session = sessionRepository.findById(form.getSessionId())
            .orElseThrow(() -> new IllegalArgumentException("报名场次不存在"));
        if (session.isFull()) {
            throw new SessionFullException();
        }

        session.registerOne();
        sessionRepository.save(session);

        String no = "REG-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        return registrationRepository.save(new Registration(
            no, form.getName(), form.getIdCard(), form.getPhone(), form.getSessionId()));
    }

    @Transactional(readOnly = true)
    public Registration findByNo(String registrationNo) {
        return registrationRepository.findByRegistrationNo(registrationNo)
            .orElseThrow(() -> new IllegalArgumentException("报名记录不存在"));
    }

    @Transactional(readOnly = true)
    public List<Registration> findAll() {
        return registrationRepository.findAll();
    }
}
