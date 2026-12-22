package edu.example.registration.web;

import edu.example.registration.service.RegistrationService;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class AdminController {
    private final RegistrationService registrationService;

    public AdminController(RegistrationService registrationService) {
        this.registrationService = registrationService;
    }

    @GetMapping("/admin/registrations")
    String registrations(Model model) {
        model.addAttribute("registrations", registrationService.findAll());
        return "admin-registrations";
    }
}
