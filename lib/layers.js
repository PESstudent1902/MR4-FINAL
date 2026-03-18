'use strict';

// Each layer matches the actual file naming (Layer1–Layer7 + Entity_Reference)
// tables[] = all sheets within that layer file
const LAYERS = [

  // ── PACKAGE ALPHA — unlocks immediately ──────────────────
  {
    id: '1', package: 'ALPHA', packageLabel: 'PKG ALPHA', unlockMins: 0,
    icon: '📡', name: 'Flight Telemetry',
    desc: 'Raw radar and transponder pings for MR-404. GPS coordinates, altitude, speed, heading.',
    tables: [
      { key: 'flight_telemetry', label: 'Flight Telemetry' }
    ]
  },
  {
    id: '2', package: 'ALPHA', packageLabel: 'PKG ALPHA', unlockMins: 0,
    icon: '🪪', name: 'Passenger Manifest',
    desc: 'Four linked sheets: passenger records, full booking transactions, residential address lookup, and cabin service log.',
    tables: [
      { key: 'passenger_manifest',  label: 'Passenger Manifest' },
      { key: 'booking_records',     label: 'Booking Records'    },
      { key: 'building_reference',  label: 'Building Reference' },
      { key: 'cabin_service_log',   label: 'Cabin Service Log'  }
    ]
  },
  {
    id: '2b', package: 'ALPHA', packageLabel: 'PKG ALPHA', unlockMins: 0,
    icon: '🛂', name: 'Passport Database',
    desc: 'INTERPOL cross-reference: passport validity, nationality, date of birth, travel flags.',
    tables: [
      { key: 'passport_database', label: 'Passport Database' }
    ]
  },

  // ── PACKAGE BRAVO — T+120 min ─────────────────────────────
  {
    id: '3', package: 'BRAVO', packageLabel: 'PKG BRAVO', unlockMins: 120,
    icon: '⛽', name: 'Fuel Logs',
    desc: 'Two sheets: internal fuel purchase records for MR-404 and five prior flights, plus the official crash report fuel figures filed after the disappearance.',
    tables: [
      { key: 'fuel_purchase_records',   label: 'Fuel Purchase Records'  },
      { key: 'official_crash_report',   label: 'Official Crash Report'  }
    ]
  },

  // ── PACKAGE CHARLIE — T+240 min ───────────────────────────
  {
    id: '4', package: 'CHARLIE', packageLabel: 'PKG CHARLIE', unlockMins: 240,
    icon: '📻', name: 'ATC Transcripts',
    desc: 'Air Traffic Control communication log — KL Approach through Singapore Control, including partial Batam contact at 02:41 UTC.',
    tables: [
      { key: 'atc_logs', label: 'ATC Transcripts' }
    ]
  },

  // ── PACKAGE DELTA — T+330 min ─────────────────────────────
  {
    id: '5', package: 'DELTA', packageLabel: 'PKG DELTA', unlockMins: 330,
    icon: '📋', name: 'Insurance Claims',
    desc: 'Two sheets: claims filed with LloydsBridge after the disappearance, plus the full ACRA corporate registry extract for the filing entity.',
    tables: [
      { key: 'insurance_claims',  label: 'Insurance Claims'   },
      { key: 'corporate_registry',label: 'Corporate Registry' }
    ]
  },
  {
    id: '6', package: 'DELTA', packageLabel: 'PKG DELTA', unlockMins: 330,
    icon: '📦', name: 'Cargo & CCTV',
    desc: 'Two sheets: official KLIA cargo manifest for MR-404, and terminal CCTV entry/exit log covering the night before departure.',
    tables: [
      { key: 'cargo_manifest',  label: 'Cargo Manifest'     },
      { key: 'cargo_cctv',      label: 'CCTV Timestamp Log' }
    ]
  },
  {
    id: 'er', package: 'DELTA', packageLabel: 'PKG DELTA', unlockMins: 330,
    icon: '🏛', name: 'Entity Reference',
    desc: 'Corporate identifier lookup table. Cross-reference entity codes found across all other datasets.',
    tables: [
      { key: 'entity_reference', label: 'Entity Reference' }
    ]
  },

  // ── PACKAGE ECHO — T+420 min ──────────────────────────────
  {
    id: '7', package: 'ECHO', packageLabel: 'PKG ECHO', unlockMins: 420,
    icon: '🔬', name: 'Medical Examiner',
    desc: 'Three sheets: full autopsy report, toxicology panel, and itemised evidence log recovered with the subject on Batam Island.',
    tables: [
      { key: 'autopsy_report',    label: 'Autopsy Report'    },
      { key: 'toxicology_report', label: 'Toxicology Report' },
      { key: 'evidence_log',      label: 'Evidence Log'      }
    ]
  },
];

module.exports = { LAYERS };
