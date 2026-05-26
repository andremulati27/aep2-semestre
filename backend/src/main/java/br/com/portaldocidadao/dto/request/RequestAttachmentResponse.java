package br.com.portaldocidadao.dto.request;

import java.time.LocalDateTime;

public record RequestAttachmentResponse(
        Long id,
        Long requestId,
        String fileName,
        String filePath,
        String contentType,
        long size,
        LocalDateTime createdAt
) {
}
