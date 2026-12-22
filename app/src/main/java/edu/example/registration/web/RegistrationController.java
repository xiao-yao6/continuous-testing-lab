package edu.example.registration.web;

import edu.example.registration.model.Registration;
import edu.example.registration.repository.CourseSessionRepository;
import edu.example.registration.service.DuplicateRegistrationException;
import edu.example.registration.service.RegistrationService;
import edu.example.registration.service.SessionFullException;
import jakarta.validation.Valid;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;

@Controller
public class RegistrationController {
    private final RegistrationService registrationService;
    private final CourseSessionRepository sessionRepository;

    public RegistrationController(RegistrationService registrationService,
                                  CourseSessionRepository sessionRepository) {
        this.registrationService = registrationService;
        this.sessionRepository = sessionRepository;
    }

    @GetMapping({"/", "/register"})
    String form(Model model) {
        if (!model.containsAttribute("registrationForm")) {
            model.addAttribute("registrationForm", new RegistrationForm());
        }
        model.addAttribute("sessions", sessionRepository.findAll());
        return "register";
    }

    @PostMapping("/register")
    String submit(@Valid @ModelAttribute RegistrationForm registrationForm,
                  BindingResult bindingResult, Model model) {
        if (bindingResult.hasErrors()) {
            model.addAttribute("sessions", sessionRepository.findAll());
            return "register";
        }
        try {
            Registration registration = registrationService.register(registrationForm);
            return "redirect:/registration/success/" + registration.getRegistrationNo();
        } catch (DuplicateRegistrationException | SessionFullException ex) {
            bindingResult.reject("registration", ex.getMessage());
            model.addAttribute("sessions", sessionRepository.findAll());
            return "register";
        }
    }

    @GetMapping("/registration/success/{registrationNo}")
    String success(@PathVariable String registrationNo, Model model) {
        model.addAttribute("registration", registrationService.findByNo(registrationNo));
        return "success";
    }

    @GetMapping("/login")
    String login() {
        return "login";
    }
}
