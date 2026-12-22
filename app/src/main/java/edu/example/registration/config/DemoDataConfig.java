package edu.example.registration.config;

import edu.example.registration.model.CourseSession;
import edu.example.registration.repository.CourseSessionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DemoDataConfig {
    @Bean
    CommandLineRunner initializeSessions(CourseSessionRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new CourseSession("session-a", "Java Web 基础班", 2));
                repository.save(new CourseSession("session-b", "软件测试实践班", 3));
            }
        };
    }
}
