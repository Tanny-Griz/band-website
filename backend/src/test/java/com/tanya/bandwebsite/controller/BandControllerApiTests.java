package com.tanya.bandwebsite.controller;

import com.tanya.bandwebsite.model.Band;
import com.tanya.bandwebsite.repository.BandRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.nio.charset.StandardCharsets;
import java.util.Base64;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.content;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

// Tests the public and protected REST endpoints for Band.
@SpringBootTest(properties = {
        "admin.username=test-admin",
        "admin.password-hash=$2a$10$SUKiddGfPNqIQC9b31BCP.4TpqJ4g4Su3zFMjLGSh7c5vqTTHCGRC"
})
@AutoConfigureMockMvc
class BandControllerApiTests {

    private static final String TEST_BAND_PREFIX = "API Test Band ";

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private BandRepository bandRepository;

    @AfterEach
    void cleanUpTestBands() {
        var testBands = bandRepository.findAll().stream()
                .filter(band -> (band.getBandName() != null && band.getBandName().startsWith(TEST_BAND_PREFIX))
                        || (band.getDescription() != null && band.getDescription().contains("API test")))
                .toList();

        bandRepository.deleteAll(testBands);
        bandRepository.flush();
    }

    @Test
    void getAllBandsIsPublicAndReturnsJsonArray() throws Exception {
        mockMvc.perform(get("/api/bands"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$").isArray());
    }

    @Test
    void getBandByIdReturnsNotFoundForMissingBand() throws Exception {
        mockMvc.perform(get("/api/bands/9223372036854775807"))
                .andExpect(status().isNotFound());
    }

    @Test
    void createBandRequiresAdminCredentials() throws Exception {
        mockMvc.perform(post("/api/bands")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(bandJson("API Test Band Unauthorized", "Rock", "Test description")))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void createBandRejectsBlankBandName() throws Exception {
        mockMvc.perform(post("/api/bands")
                        .header(HttpHeaders.AUTHORIZATION, basicAuth("test-admin", "test-password"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(bandJson("   ", "Rock", "Test description")))
                .andExpect(status().isBadRequest());
    }

    @Test
    void createBandReturnsCreatedBand() throws Exception {
        String bandName = TEST_BAND_PREFIX + "Create";

        mockMvc.perform(post("/api/bands")
                        .header(HttpHeaders.AUTHORIZATION, basicAuth("test-admin", "test-password"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(bandJson(bandName, "Electronic", "Created through API test")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.bandId").isNumber())
                .andExpect(jsonPath("$.bandName").value(bandName))
                .andExpect(jsonPath("$.genre").value("Electronic"));
    }

    @Test
    void updateBandChangesExistingBand() throws Exception {
        Band band = saveTestBand("Update");

        mockMvc.perform(put("/api/bands/{id}", band.getBandId())
                        .header(HttpHeaders.AUTHORIZATION, basicAuth("test-admin", "test-password"))
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(bandJson("Updated Band", "Darkwave", "Updated through API test")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.bandId").value(band.getBandId()))
                .andExpect(jsonPath("$.bandName").value("Updated Band"))
                .andExpect(jsonPath("$.genre").value("Darkwave"));
    }

    @Test
    void deleteBandRemovesExistingBand() throws Exception {
        Band band = saveTestBand("Delete");

        mockMvc.perform(delete("/api/bands/{id}", band.getBandId())
                        .header(HttpHeaders.AUTHORIZATION, basicAuth("test-admin", "test-password")))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/bands/{id}", band.getBandId()))
                .andExpect(status().isNotFound());
    }

    private Band saveTestBand(String suffix) {
        Band band = new Band();
        band.setBandName(TEST_BAND_PREFIX + suffix);
        band.setGenre("Test genre");
        band.setDescription("Created for automated API testing");
        return bandRepository.saveAndFlush(band);
    }

    private String bandJson(String bandName, String genre, String description) {
        return "{"
                + "\"bandName\":\"" + bandName + "\","
                + "\"genre\":\"" + genre + "\","
                + "\"description\":\"" + description + "\""
                + "}";
    }

    private String basicAuth(String username, String password) {
        String credentials = username + ":" + password;
        String encodedCredentials = Base64.getEncoder()
                .encodeToString(credentials.getBytes(StandardCharsets.UTF_8));
        return "Basic " + encodedCredentials;
    }
}
