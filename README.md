# Cybersecurity Internship: Web Application Hardening Project
## Project Overview
This project involves a comprehensive security audit and hardening of a Node.js-based User Management System. The goal was to identify common web vulnerabilities and implement industry-standard security measures.

## 🛠 Features & Security Implementations
I have transformed a vulnerable application into a secured system by completing the following tasks:

## Week 1: Security Assessment
### Manual Testing: 
Performed XSS (Cross-Site Scripting) and SQL Injection (Bypass) attacks.

### Automated Scanning:
Used OWASP ZAP to identify security misconfigurations and missing headers.

### Network Scanning: 
Used Nmap to identify open ports and services running on the host.

## Week 2: Implementing Defense
### Input Validation: 
Integrated the validator library to ensure data integrity and prevent malicious payloads.

### Password Hashing: 
Implemented bcrypt for secure password storage using salts (10 rounds).

### Secure Headers: 
Integrated helmet.js to protect against common attacks like Clickjacking and MIME-sniffing.

### Authentication: 
Added jsonwebtoken (JWT) for secure, stateless user sessions.

## Week 3: Advanced Security & Monitoring
### Logging:
Set up winston to generate a security.log file, recording successful events and unauthorized access attempts.

### Penetration Testing: 
Verified port security using Nmap.