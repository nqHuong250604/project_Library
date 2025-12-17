package net.se.lms.controller;

import lombok.RequiredArgsConstructor;
import net.se.lms.entity.SupportRequest;
import net.se.lms.repository.SupportRequestRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/support")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class SupportRequestController {

    private final SupportRequestRepository supportRequestRepository;

    // Gửi yêu cầu hỗ trợ
    @PostMapping
    public ResponseEntity<SupportRequest> createSupportRequest(@RequestBody SupportRequest request) {
        request.setCreatedAt(LocalDateTime.now());
        SupportRequest saved = supportRequestRepository.save(request);
        return ResponseEntity.ok(saved);
    }

    // Xem tất cả yêu cầu hỗ trợ (chỉ ADMIN mới dùng)
    @GetMapping
    public ResponseEntity<List<SupportRequest>> getAllSupportRequests() {
        return ResponseEntity.ok(supportRequestRepository.findAll());
    }
}
