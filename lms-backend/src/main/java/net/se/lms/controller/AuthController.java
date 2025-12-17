package net.se.lms.controller;

import lombok.RequiredArgsConstructor;
import net.se.lms.entity.Role;
import net.se.lms.entity.User;
import net.se.lms.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

@CrossOrigin(origins = "http://localhost:3001", allowCredentials = "true")
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    // ==== API ĐĂNG KÝ ====
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User request) {
        if (userRepository.findByUsername(request.getUsername()) != null) {
            return ResponseEntity.badRequest().body(Map.of("error", "Tên đăng nhập đã tồn tại"));
        }

        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword())); // mã hóa
        user.setEmail(request.getEmail());
        user.setRoles(Set.of(Role.ROLE_USER)); // mặc định ROLE_USER

        userRepository.save(user);

        return ResponseEntity.ok(Map.of("message", "Đăng ký thành công"));
    }

    // ==== API ĐĂNG NHẬP (REST, kiểm tra username/password) ====
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String,String> request){
        System.out.println("Username: " + request.get("username"));
        System.out.println("Password: " + request.get("password"));
        User user = userRepository.findByUsername(request.get("username"));
        System.out.println("User from DB: " + user);
        if(user == null || !passwordEncoder.matches(request.get("password"), user.getPassword())){
            return ResponseEntity.status(401).body(Map.of("error","Sai username hoặc password"));
        }
        return ResponseEntity.ok(Map.of(
                "id", user.getId(),
                "username", user.getUsername(),
                "roles", user.getRoles()
        ));
    }

    // ==== API LẤY THÔNG TIN USER HIỆN TẠI ====
    @GetMapping("/me")
    public ResponseEntity<?> getCurrentUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        if (auth == null || !auth.isAuthenticated() || auth.getPrincipal().equals("anonymousUser")) {
            return ResponseEntity.status(401).body(Map.of("authenticated", false));
        }

        String username = auth.getName();
        Set<String> roles = auth.getAuthorities()
                .stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.toSet());

        return ResponseEntity.ok(Map.of(
                "authenticated", true,
                "username", username,
                "roles", roles
        ));
    }

    // ==== API LOGOUT (chỉ xóa session, nếu dùng HTTP Basic thì frontend bỏ auth header) ====
    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        SecurityContextHolder.clearContext();
        return ResponseEntity.ok(Map.of("message", "Đã logout"));
    }
}
