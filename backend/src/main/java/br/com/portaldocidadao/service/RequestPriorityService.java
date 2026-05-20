package br.com.portaldocidadao.service;

import br.com.portaldocidadao.entity.RequestPriority;
import org.springframework.stereotype.Service;

import java.util.Locale;

@Service
public class RequestPriorityService {

    public RequestPriority classify(String category, String title, String description, String occurrenceType) {
        String text = normalize(category + " " + title + " " + description + " " + occurrenceType);

        if (containsAny(text, "vazamento", "risco", "emergencia", "urgente", "alagamento", "buraco", "acidente")) {
            return RequestPriority.ALTA;
        }

        if (containsAny(text, "iluminacao", "luz", "poste", "semaforo", "transporte", "saude")) {
            return RequestPriority.MEDIA;
        }

        if (containsAny(text, "limpeza", "entulho", "pintura", "capina", "jardinagem")) {
            return RequestPriority.BAIXA;
        }

        return RequestPriority.MEDIA;
    }

    private boolean containsAny(String text, String... keywords) {
        for (String keyword : keywords) {
            if (text.contains(keyword)) {
                return true;
            }
        }
        return false;
    }

    private String normalize(String value) {
        return value == null ? "" : value.toLowerCase(Locale.ROOT);
    }
}
