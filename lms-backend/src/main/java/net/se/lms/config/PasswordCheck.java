package net.se.lms.config;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordCheck {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

        // Hash copy từ DB
        String hashFromDB = "$10$3Yq7kXoGyA9UxbF6kp/j8O9YoVxgSPzAg8zvN6MZ6cEkZbmXOVxMu";

        // Danh sách password raw cần test
        String[] rawPasswords = {
                "123456", "654321", "25062004"
        };

        for (String raw : rawPasswords) {
            boolean matches = encoder.matches(raw, hashFromDB);
            System.out.println("Test password \"" + raw + "\": " + matches);
        }
    }
}

