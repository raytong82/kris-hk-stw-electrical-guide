# HK STW Electrical Engineering Guide

An interactive web application explaining electrical engineering for **Sewage Treatment Works (STW)** in graphical representation, tailored to **Hong Kong engineering guidelines and statutory standards**.

## Hong Kong Standards Covered
- **EMSD Code of Practice (CoP)** for the Electricity (Wiring) Regulations (**Cap. 406E**), including WR1/WR2 certification and REW Grades A/B/C/H
- **DSD / ArchSD General Specification for Electrical Installation (EE GS)** — Form 4b MCC internal separation, N+1 redundancy, H₂S corrosion protection (316L SS / GRP)
- **CLP Power & HK Electric Supply Rules** — 11kV/380V dual-transformer interlocking, power factor (>=0.85 lagging), starting current limits, harmonic compliance (IEEE 519 / utility limits)
- **IEC 60079 (Hazardous Areas)** — Zone 0 / 1 / 2 classification for wet wells, screen rooms, and anaerobic digesters (CH₄ IIA T1, H₂S IIB T3; Ex d / Ex e / Ex ia)

## Features
- **Interactive SVG Schematics**:
  - **11kV/380V Power SLD** with operating mode simulator (`Normal Mains`, `Mains Failure (Gen)`, `Tx1 Outage (Bus-Coupler)`) and clickable node inspector
  - **STW Process-to-Electrical Map** (8 stages from Inlet Wet Well to UV Disinfection & SCADA)
  - **Hazardous Areas (Ex) & HK Earthing** (Zone 0/1/2 cross-section, HK cable colors, TN-S fault loop & RCD selectivity)
- **Flashcards**: 24 study cards across 5 categories, including inline SVG engineering diagrams, 3D flip interaction, keyboard shortcuts, and mastery tracking.
- **Multiple-Choice Quiz**: 24 questions (12 plain English + 12 diagram-based) with instant grading, HK standard references, and automatic saving of wrong answers.
- **Wrong-Answer Bank**: Persistent `localStorage` bank with revisit mode, resolution tracking, miss count, embedded diagrams, and JSON export/import.

## Local Development
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy to Vercel (Auto-Deploy on Push)
This project includes `vercel.json` for SPA routing. Connect this GitHub repository to Vercel once:
- Import `raytong82/hk-stw-electrical-guide` in Vercel (Framework Preset: **Vite**).
- Every subsequent push to `main` automatically triggers a production deployment.
