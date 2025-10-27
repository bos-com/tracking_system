package com.tracking.utils;

import java.time.LocalDateTime;

public class ReportGenerator {
    public static void main(String[] args){
        System.out.println("Report Generator - sample Java utility");
        System.out.println("Generated at: " + LocalDateTime.now());
        // In real use, call backend API and produce a report (CSV/PDF).
    }
}
