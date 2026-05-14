package br.com.portaldocidadao.service;

import br.com.portaldocidadao.repository.ServiceRequestRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ServiceRequestService {

    private final ServiceRequestRepository serviceRequestRepository;

    public long countRequests() {
        return serviceRequestRepository.count();
    }
}
