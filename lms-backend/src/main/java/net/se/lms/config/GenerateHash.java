package net.se.lms.config;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class GenerateHash {
    public static void main(String[] args) {
        BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();
        String rawPassword = "654321"; // mật khẩu bạn muốn đặt lại
        String encoded = encoder.encode(rawPassword);
        System.out.println("Hash mới: " + encoded);
    }
}

