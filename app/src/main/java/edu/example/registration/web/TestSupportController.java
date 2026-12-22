package edu.example.registration.web;

import edu.example.registration.model.CourseSession;
import edu.example.registration.repository.CourseSessionRepository;
import edu.example.registration.repository.RegistrationRepository;
import java.util.Map;
import org.springframework.context.annotation.Profile;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@Profile("test")
@RestController
@RequestMapping("/test-support")
public class TestSupportController {
    private final RegistrationRepository registrationRepository;
    private final CourseSessionRepository sessionRepository;

    public TestSupportController(RegistrationRepository registrationRepository,
                                 CourseSessionRepository sessionRepository) {
        this.registrationRepository = registrationRepository;
        this.sessionRepository = sessionRepository;
    }

    @PostMapping("/reset")
    @Transactional
    public Map<String, Object> reset() {
        registrationRepository.deleteAllInBatch();
        sessionRepository.deleteAllInBatch();
        sessionRepository.save(new CourseSession("session-a", "Java Web 基础班", 2));
        sessionRepository.save(new CourseSession("session-b", "软件测试实践班", 3));
        return Map.of("status", "reset", "registrationCount", 0);
    }

    @PostMapping("/sessions/{id}/remaining/{remaining}")
    @Transactional
    public Map<String, Object> setRemaining(@PathVariable String id, @PathVariable int remaining) {
        CourseSession session = sessionRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("场次不存在"));
        session.setRemaining(remaining);
        sessionRepository.save(session);
        return Map.of("sessionId", id, "remaining", session.getRemaining());
    }

    @GetMapping("/state")
    public Map<String, Object> state(@RequestParam(defaultValue = "session-a") String sessionId) {
        CourseSession session = sessionRepository.findById(sessionId).orElseThrow();
        return Map.of("capacity", session.getCapacity(), "registeredCount", session.getRegisteredCount(),
            "remaining", session.getRemaining(), "records", registrationRepository.countBySessionId(sessionId));
    }

    @GetMapping("/registrations/count")
    public Map<String, Object> count(@RequestParam String sessionId) {
        return Map.of("sessionId", sessionId, "count", registrationRepository.countBySessionId(sessionId));
    }
}
