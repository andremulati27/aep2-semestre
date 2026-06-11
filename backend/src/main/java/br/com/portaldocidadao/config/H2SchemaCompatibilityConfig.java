package br.com.portaldocidadao.config;

import lombok.RequiredArgsConstructor;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.jdbc.core.JdbcTemplate;

@Configuration
@RequiredArgsConstructor
public class H2SchemaCompatibilityConfig implements ApplicationRunner {

    private final JdbcTemplate jdbcTemplate;

    @Override
    public void run(ApplicationArguments args) {
        try {
            jdbcTemplate.execute("alter table service_requests alter column status varchar(20)");
            jdbcTemplate.update("update service_requests set status = 'EM_ANDAMENTO' where status = 'EM_ANALISE'");
        } catch (RuntimeException ignored) {
            // The table may not exist yet on a fresh database.
        }
    }
}
