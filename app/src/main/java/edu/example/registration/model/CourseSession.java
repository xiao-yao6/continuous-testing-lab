package edu.example.registration.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Version;

@Entity
@Table(name = "course_sessions")
public class CourseSession {
    @Id
    private String id;
    private String name;
    private int capacity;
    private int registeredCount;
    @Version
    private long version;

    protected CourseSession() {
    }

    public CourseSession(String id, String name, int capacity) {
        this.id = id;
        this.name = name;
        this.capacity = capacity;
        this.registeredCount = 0;
    }

    public boolean isFull() {
        return registeredCount >= capacity;
    }

    public void registerOne() {
        if (isFull()) {
            throw new IllegalStateException("Session is full");
        }
        registeredCount++;
    }

    public void reset(int newCapacity) {
        this.capacity = newCapacity;
        this.registeredCount = 0;
    }

    public void setRemaining(int remaining) {
        this.capacity = this.registeredCount + Math.max(remaining, 0);
    }

    public String getId() { return id; }
    public String getName() { return name; }
    public int getCapacity() { return capacity; }
    public int getRegisteredCount() { return registeredCount; }
    public int getRemaining() { return Math.max(capacity - registeredCount, 0); }
}
