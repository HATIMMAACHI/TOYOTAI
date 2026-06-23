package com.toyota.backend.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;

@Component
public class AuthenticationEnforcerFilter extends OncePerRequestFilter {

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        String path = request.getRequestURI();

        // Skip auth endpoints and preflight
        if (request.getMethod().equalsIgnoreCase("OPTIONS") || path.startsWith("/auth")) {
            filterChain.doFilter(request, response);
            return;
        }

        // Only enforce for API paths
        if (path.startsWith("/api/")) {
            if (SecurityContextHolder.getContext().getAuthentication() == null) {
                response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
                response.setContentType("application/json");
                response.getWriter().write("{\"error\":\"Unauthorized - authentication required\"}");
                return;
            }
        }

        filterChain.doFilter(request, response);
    }
}
