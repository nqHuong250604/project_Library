package net.se.lms.config;

import org.springframework.web.servlet.mvc.method.annotation.RequestMappingHandlerMapping;
import org.springframework.context.ApplicationContext;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class EndpointLogger implements CommandLineRunner {
    private final ApplicationContext context;

    public EndpointLogger(ApplicationContext context) {
        this.context = context;
    }

    @Override
    public void run(String... args) {
        RequestMappingHandlerMapping mapping = context.getBean(RequestMappingHandlerMapping.class);
        mapping.getHandlerMethods().forEach((k, v) -> System.out.println(k + " => " + v));
    }
}

