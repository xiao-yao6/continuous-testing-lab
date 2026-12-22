package edu.example.registration.service;

public class SessionFullException extends RuntimeException {
    public SessionFullException() {
        super("该场次名额已满");
    }
}
