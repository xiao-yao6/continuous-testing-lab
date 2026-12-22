package edu.example.registration.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "registrations")
public class Registration {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String registrationNo;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true, length = 18)
    private String idCard;

    @Column(nullable = false, length = 11)
    private String phone;

    @Column(nullable = false)
    private String sessionId;

    protected Registration() {
    }

    public Registration(String registrationNo, String name, String idCard, String phone, String sessionId) {
        this.registrationNo = registrationNo;
        this.name = name;
        this.idCard = idCard;
        this.phone = phone;
        this.sessionId = sessionId;
    }

    public Long getId() { return id; }
    public String getRegistrationNo() { return registrationNo; }
    public String getName() { return name; }
    public String getIdCard() { return idCard; }
    public String getPhone() { return phone; }

    public String getMaskedPhone() {
        if (phone == null || phone.length() < 7) {
            return phone;
        }
        return phone.substring(0, 3) + "****" + phone.substring(phone.length() - 4);
    }

    public String getSessionId() { return sessionId; }
}
