package com.tanya.bandwebsite;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

// Verifies that the complete Spring Boot application context starts successfully.
@SpringBootTest(properties = {
        "admin.username=test-admin",
        "admin.password-hash=$2a$10$SUKiddGfPNqIQC9b31BCP.4TpqJ4g4Su3zFMjLGSh7c5vqTTHCGRC"
})
class BackendApplicationContextTests {

    @Test
    void contextLoads() {
    }
}
