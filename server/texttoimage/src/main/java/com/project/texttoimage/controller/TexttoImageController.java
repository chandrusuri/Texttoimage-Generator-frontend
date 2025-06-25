package com.project.texttoimage.controller;

import org.apache.http.HttpEntity;
import org.apache.http.client.methods.CloseableHttpResponse;
import org.apache.http.client.methods.HttpPost;
import org.apache.http.entity.ContentType;
import org.apache.http.entity.mime.MultipartEntityBuilder;
import org.apache.http.impl.client.CloseableHttpClient;
import org.apache.http.impl.client.HttpClients;
import org.apache.http.util.EntityUtils;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequestMapping("/api/image")
public class TexttoImageController {

    private static final String CLIPDROP_API_URL = "https://clipdrop-api.co/text-to-image/v1";

    @Value("${clipdrop.api.key}")
    private String apiKey;

    @CrossOrigin(origins = "http://localhost:5173")
    @PostMapping(value = "/generate", produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<byte[]> generateImage(@RequestParam("prompt") String prompt) throws IOException {
        HttpPost post = new HttpPost(CLIPDROP_API_URL);

        MultipartEntityBuilder builder = MultipartEntityBuilder.create();
        builder.addTextBody("prompt", prompt, ContentType.TEXT_PLAIN);
        HttpEntity multipart = builder.build();

        post.setEntity(multipart);
        post.setHeader("x-api-key", apiKey);

        try (CloseableHttpClient httpClient = HttpClients.createDefault();
             CloseableHttpResponse response = httpClient.execute(post)) {

            HttpEntity responseEntity = response.getEntity();
            byte[] imageBytes = responseEntity != null ? EntityUtils.toByteArray(responseEntity) : null;

            if (imageBytes == null) {
                return ResponseEntity.status(500).build();
            }

            return ResponseEntity.ok()
                    .contentType(MediaType.IMAGE_PNG)
                    .body(imageBytes);
        }
    }
}
