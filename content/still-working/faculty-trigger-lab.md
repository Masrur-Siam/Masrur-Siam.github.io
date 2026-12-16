---
title: "Faculty Trigger Lab — MySQL Active Triggers"
date: 2026-04-13
description: "MySQL active database project implementing BEFORE UPDATE and AFTER UPDATE triggers to automate faculty salary increments and maintain audit logs."
type: "still-working"
category: "Database & Algorithms"
featured: false
showInHome: true
badges: ["MySQL", "SQL Triggers", "Audit Log", "DBMS Lab"]
tags: ["MySQL", "SQL", "Triggers", "DBMS", "Database"]
external_link: "https://masrur-siam.github.io/Create-database-faculty_trigger_lab-Lab-report04/"
repo_link: "https://github.com/Masrur-Siam/Create-database-faculty_trigger_lab-Lab-report04"
image: "/images/projects/faculty-trigger-thumb.jpg"
---

### Project Overview
**Faculty Trigger Lab (`faculty_trigger_lab`)** demonstrates active database programming in **MySQL** using automated triggers to enforce faculty salary increment business logic and maintain an immutable audit trail.

### Trigger & Schema Architecture
* **`EMPLOYEE` & `SALARY_LOG` Tables:** Tracks faculty tenure, publication counts, and historical salary updates with timestamps and notes.
* **`BEFORE UPDATE` (`trg_calculate_increment`):** Automatically applies 20% (duration > 1 yr & publications > 4), 10% (2–3 publications), 5% (1 publication), or 0% increments before disk write.
* **`AFTER UPDATE` (`trg_log_salary_change`):** Captures old/new salary values into `SALARY_LOG` for compliance auditing.

### Execution Screenshots
![Faculty Salary Audit Log](/images/projects/faculty-trigger-log.jpg)

### Links
* **GitHub Repository:** [Masrur-Siam/Create-database-faculty_trigger_lab-Lab-report04](https://github.com/Masrur-Siam/Create-database-faculty_trigger_lab-Lab-report04)
