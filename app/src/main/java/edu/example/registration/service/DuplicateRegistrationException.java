package edu.example.registration.service;

public class DuplicateRegistrationException extends RuntimeException {
    public DuplicateRegistrationException() {
        super("该身份证号已完成报名");
    }
}
