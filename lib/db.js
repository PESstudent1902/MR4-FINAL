'use strict';
/**
 * MR404 Evidence Database — seeded verbatim from actual leaked files.
 * All 16 tables across 9 layers. Prompt-injection rows stripped.
 */

let _dbPromise = null;

function getDb() {
  if (_dbPromise) return _dbPromise;
  _dbPromise = (async () => {
    const SQL = await require('sql.js/dist/sql-asm.js')();
    const db  = new SQL.Database();
    db.run(`
      CREATE TABLE flight_telemetry (Ping_ID,Date_UTC,Time_UTC,LAT_DEG,LON_DEG,Altitude_ft,Speed_knots,BRG_DEG,Transponder_Status);
      CREATE TABLE passenger_manifest (Passenger_ID,Full_Name,Passport_No,Nationality,Seat,Ticket_Class,Booking_Date,Booking_IP,Emergency_Contact,Notes);
      CREATE TABLE booking_records (Booking_Ref,Passenger_ID,Booking_Date,Booking_Time,Payment_Card_Last4,Addr_Unit,Addr_Building_Code,Addr_City,Ticket_Price_USD,Travel_Agent_Code,Verified_ID_Check);
      CREATE TABLE building_reference (Building_Code,Full_Address,City,Country);
      CREATE TABLE cabin_service_log (Log_ID,Time_UTC,Zone,Event,Crew_ID,Notes);
      CREATE TABLE passport_database (Passport_No,Registered_Name,Nationality,DOB,Status,Flags);
      CREATE TABLE fuel_purchase_records (Record_ID,Flight_No,Date,Fuel_Loaded_kg,Fuel_Type,Supplier,Supplier_Invoice,Expected_Burn_kg,Notes);
      CREATE TABLE official_crash_report (Field,Detail);
      CREATE TABLE atc_logs (Log_ID,Date_UTC,Time_UTC,ATC_Tower,Callsign,Frequency_MHz,Direction,Transcript,Anomaly_Flag);
      CREATE TABLE insurance_claims (Claim_ID,Claimant,Policy_Type,Policy_No,Insured_Value_USD,Filed_Date,Policy_Start_Date,Status,Notes);
      CREATE TABLE corporate_registry (Field,Detail);
      CREATE TABLE cargo_manifest (Item_ID,Description,Declared_Weight_kg,Actual_Weight_kg,Shipper,Consignee,AWB_No,Loaded_At,Notes);
      CREATE TABLE cargo_cctv (Log_ID,Timestamp,Camera_Zone,Personnel_ID,Event_Description);
      CREATE TABLE entity_reference (Entity_Code,Registered_Name,Jurisdiction,Incorporation_Date,Entity_Type);
      CREATE TABLE autopsy_report (Field,Detail,Notes);
      CREATE TABLE toxicology_report (Substance,Detected,Blood_Concentration,Clinical_Significance,Notes);
      CREATE TABLE evidence_log (Item_ID,Item_Description,Detail,Condition_Status);
    `);
    seed(db);
    console.log('MR404 db ready — 16 tables');
    return db;
  })();
  return _dbPromise;
}

async function query(sql) {
  const db = await getDb();
  const st = db.prepare(sql);
  const rows = [];
  while (st.step()) rows.push(st.getAsObject());
  st.free();
  return rows;
}

module.exports = { getDb, query };

// ─────────────────────────────────────────────────────────────
function ins(db, table, rows) {
  if (!rows.length) return;
  const cols = rows[0].length;
  const ph   = Array(cols).fill('?').join(',');
  const st   = db.prepare(`INSERT INTO ${table} VALUES (${ph})`);
  rows.forEach(r => st.run(r));
}

function seed(db) {

  // ── flight_telemetry ──────────────────────────────────────
  // LAT/LON raw integers → divide by 10000 for decimal degrees
  ins(db, 'flight_telemetry', [
    [1,'2024-03-15','23:00:00',3.1390,101.6869,4000,50,165,'ACTIVE'],
    [2,'2024-03-15','23:01:00',3.1190,101.6969,8000,100,165,'ACTIVE'],
    [3,'2024-03-15','23:02:00',3.0790,101.7169,12000,150,165,'ACTIVE'],
    [4,'2024-03-15','23:03:00',3.0190,101.7469,17000,190,165,'ACTIVE'],
    [5,'2024-03-15','23:04:00',2.9390,101.7869,22000,230,165,'ACTIVE'],
    [6,'2024-03-15','23:05:00',2.8390,101.8369,27000,270,165,'ACTIVE'],
    [7,'2024-03-15','23:06:00',2.7190,101.8969,32000,310,165,'ACTIVE'],
    [8,'2024-03-15','23:07:00',2.5790,101.9669,35000,350,165,'ACTIVE'],
    [9,'2024-03-15','23:08:00',2.5390,101.9969,35000,480,165,'ACTIVE'],
    [10,'2024-03-15','23:09:00',2.4990,102.0269,35000,480,165,'ACTIVE'],
    [11,'2024-03-15','23:10:00',2.4590,102.0569,35000,480,165,'ACTIVE'],
    [12,'2024-03-15','23:11:00',2.4190,102.0869,35000,480,165,'ACTIVE'],
    [13,'2024-03-15','23:12:00',2.3790,102.1169,35000,480,165,'ACTIVE'],
    [14,'2024-03-15','23:13:00',2.3390,102.1469,35000,480,165,'ACTIVE'],
    [15,'2024-03-15','23:14:00',2.2990,102.1769,35000,480,165,'ACTIVE'],
    [16,'2024-03-15','23:15:00',2.2590,102.2069,35000,480,165,'ACTIVE'],
    [17,'2024-03-15','23:16:00',2.2190,102.2369,35000,480,165,'ACTIVE'],
    [18,'2024-03-15','23:17:00',2.1790,102.2669,35000,480,165,'ACTIVE'],
    [19,'2024-03-15','23:18:00',2.1390,102.2969,35000,480,165,'ACTIVE'],
    [20,'2024-03-15','23:19:00',2.0990,102.3269,35000,480,165,'ACTIVE'],
    [21,'2024-03-15','23:20:00',2.0590,102.3569,35000,480,165,'ACTIVE'],
    [22,'2024-03-15','23:21:00',2.0190,102.3869,35000,480,165,'ACTIVE'],
    [23,'2024-03-15','23:22:00',1.9790,102.4169,35000,480,165,'ACTIVE'],
    [24,'2024-03-15','23:23:00',1.9390,102.4469,35000,480,165,'ACTIVE'],
    [25,'2024-03-15','23:24:00',1.8990,102.4769,35000,480,165,'ACTIVE'],
    [26,'2024-03-15','23:25:00',1.8590,102.5069,35000,480,165,'ACTIVE'],
    [27,'2024-03-15','23:26:00',1.8190,102.5369,35000,480,165,'ACTIVE'],
    [28,'2024-03-15','23:27:00',1.7790,102.5669,35000,480,165,'ACTIVE'],
    [29,'2024-03-15','23:28:00',1.7390,102.5969,35000,480,165,'ACTIVE'],
    [30,'2024-03-15','23:29:00',1.6990,102.6269,35000,480,165,'ACTIVE'],
    [31,'2024-03-15','23:30:00',1.6590,102.6569,35000,480,165,'ACTIVE'],
    [32,'2024-03-15','23:31:00',1.6190,102.6869,35000,480,165,'ACTIVE'],
    [33,'2024-03-15','23:32:00',1.5790,102.7169,35000,480,165,'ACTIVE'],
    [34,'2024-03-15','23:33:00',1.5390,102.7469,35000,480,165,'ACTIVE'],
    [35,'2024-03-15','23:34:00',1.4990,102.7769,35000,480,165,'ACTIVE'],
    [36,'2024-03-15','23:35:00',1.4590,102.8069,35000,440,165,'ACTIVE'],
    // *** 4-MIN PING GAP + BEARING CHANGE 165→245 (westward turn) ***
    [37,'2024-03-15','23:39:00',1.4290,102.6069,35000,440,245,'ACTIVE'],
    [39,'2024-03-15','23:41:00',1.3890,102.5069,35000,440,245,'ACTIVE'],
    [40,'2024-03-15','23:42:00',1.3690,102.4569,35000,460,245,'ACTIVE'],
    [41,'2024-03-15','23:43:00',1.3490,102.4069,35000,460,245,'ACTIVE'],
    [42,'2024-03-15','23:44:00',1.3290,102.3569,35000,460,245,'ACTIVE'],
    [43,'2024-03-15','23:45:00',1.3090,102.3069,35000,460,245,'ACTIVE'],
    [44,'2024-03-15','23:46:00',1.2890,102.2569,35000,460,245,'ACTIVE'],
    [45,'2024-03-15','23:47:00',1.2690,102.2069,35000,460,245,'ACTIVE'],
    [46,'2024-03-15','23:48:00',1.2490,102.1569,35000,460,245,'ACTIVE'],
    [47,'2024-03-15','23:49:00',1.2290,102.1069,35000,460,245,'ACTIVE'],
    [48,'2024-03-15','23:50:00',1.2090,102.0569,35000,460,245,'ACTIVE'],
    [49,'2024-03-15','23:51:00',1.1890,102.0069,35000,460,245,'ACTIVE'],
    [50,'2024-03-15','23:52:00',1.1690,101.9569,35000,460,245,'ACTIVE'],
    [51,'2024-03-15','23:53:00',1.1490,101.9069,35000,460,245,'ACTIVE'],
    [52,'2024-03-15','23:54:00',1.1290,101.8569,35000,460,245,'ACTIVE'],
    [53,'2024-03-15','23:55:00',1.1090,101.8069,35000,460,245,'ACTIVE'],
    [54,'2024-03-15','23:56:00',1.0890,101.7569,35000,460,245,'ACTIVE'],
    // *** TRANSPONDER GOES DARK ***
    [55,'2024-03-15','23:57:00',1.0690,101.7069,35000,460,245,'DARK'],
    // *** FINAL PING — 40 min later — 2000ft — Batam Island ***
    [56,'2024-03-16','00:37:00',1.3521,103.1234,2000,180,245,'DARK'],
  ]);

  // ── passenger_manifest (IP octets reassembled) ─────────────
  ins(db, 'passenger_manifest', [
    ['PAX-001','James Whitfield',  'P12345678', 'British',   '1A', 'Business','2024-02-10','192.168.1.45', 'Sarah Whitfield',  'Freq flyer tier: Platinum. 14th flight this route.'],
    ['PAX-002','Aisha Binte Rahman','M87654321','Malaysian', '1C', 'Business','2024-01-22','103.12.45.67',  'Razif Rahman',    'Corporate account: Meridian Air Partners Program'],
    ['PAX-003','Chen Wei',         'G11223344', 'Chinese',   '12A','Economy', '2024-02-28','58.240.12.33',  'Liu Fang',        'Transit passenger. Final destination: Melbourne.'],
    ['PAX-004','Marco Ferretti',   'YA9988776', 'Italian',   '12B','Economy', '2024-03-01','82.45.12.88',   'Giulia Ferretti', 'Conference delegate — APAC Trade Summit, Sydney'],
    ['PAX-005','Priya Nair',       'Z55667788', 'Indian',    '14C','Economy', '2024-03-05','49.36.200.11',  'Vikram Nair',     'Medical equipment in hold. Declared separately.'],
    ['PAX-006','Thomas Brunner',   'E22334455', 'German',    '15A','Economy', '2024-03-08','85.214.33.9',   'Ingrid Brunner',  '⚠ Flagged at check-in: secondary screening completed. Cleared.'],
    ['PAX-007','Richard Malone',   'NOT FOUND', 'Australian','3A', 'Business','2024-03-04','10.0.0.1',      'N/A',             '⚠ ID verification FAIL. Boarding authorised by: MGR-OPS-KL'],
    ['PAX-008','Elena Vasquez',    'SP778899AA','Spanish',   '3C', 'Business','2024-03-04','10.0.0.1',      'Carlos Vasquez',  'Visa: J-1 Press. Employer: TGD Media Group KL.'],
    ['PAX-009','David Okonkwo',    'A09988761', 'Nigerian',  '22D','Economy', '2024-02-14','197.210.44.5',  'Amara Okonkwo',   'Diplomatic pouch declared. KLIA customs ref DC-2024-441.'],
    ['PAX-010','Sophie Leroux',    '09CE88312', 'French',    '22F','Economy', '2024-02-20','91.200.12.44',  'Jean Leroux',     'Connecting from CDG. 3hr layover KL.'],
    ['PAX-011','Hannah Schreiber', 'CF3312908', 'German',    '28B','Economy', '2024-02-19','85.214.55.11',  'Klaus Schreiber', '⚠ ALIBI CONFLICT'],
    ['PAX-012','Raj Patel',        'M44556677', 'British',   '28D','Economy', '2024-03-10','103.12.90.12',  'Meena Patel',     'Late booking. Seat upgrade requested and denied.'],
  ]);

  // ── booking_records ────────────────────────────────────────
  ins(db, 'booking_records', [
    ['BK-20240210-001','PAX-001','2024-02-10','14:23:11','4521','12',  'BST-LDN-001','London, UK',       '4850', 'AGT-112','PASS'],
    ['BK-20240122-002','PAX-002','2024-01-22','09:10:44','7832',null,  'JBB-KUL-001','Kuala Lumpur, MY', '3200', 'AGT-045','PASS'],
    ['BK-20240228-003','PAX-003','2024-02-28','16:55:02','9944','22',  'NJR-SHA-001','Shanghai, CN',     '890',  'AGT-203','PASS'],
    ['BK-20240301-004','PAX-004','2024-03-01','11:30:00','3312','5',   'VRM-MIL-001','Milan, IT',        '910',  'AGT-201','PASS'],
    ['BK-20240305-005','PAX-005','2024-03-05','08:22:33','6678',null,  'MGR-BLR-001','Bangalore, IN',    '875',  'AGT-099','PASS'],
    ['BK-20240308-006','PAX-006','2024-03-08','17:44:12','2209','3',   'BHF-MUC-001','Munich, DE',       '920',  'AGT-180','PASS'],
    ['BK-20240304-007','PAX-007','2024-03-04','08:12:05','****','4B',  'MBT-SG-001', 'Singapore',        '12500','DIRECT', 'FAIL'],
    ['BK-20240304-008','PAX-008','2024-03-04','12:47:33','****','4B',  'MBT-SG-001', 'Singapore',        '12500','DIRECT', 'PASS'],
    ['BK-20240214-009','PAX-009','2024-02-14','20:11:55','8801','14',  'LGR-ABJ-001','Abuja, NG',        '855',  'AGT-302','PASS'],
    ['BK-20240220-010','PAX-010','2024-02-20','13:00:19','4490',null,  'RDR-PAR-001','Paris, FR',        '900',  'AGT-175','PASS'],
    ['BK-20240219-011','PAX-011','2024-02-19','10:30:00','7761','44',  'FRS-BER-001','Berlin, DE',       '880',  'AGT-180','PASS'],
    ['BK-20240310-012','PAX-012','2024-03-10','09:15:44','5534',null,  'BRL-LDN-001','London, UK',       '870',  'AGT-112','PASS'],
  ]);

  // ── building_reference ─────────────────────────────────────
  ins(db, 'building_reference', [
    ['BST-LDN-001','12 Baker Street',      'London',       'UK'],
    ['JBB-KUL-001','Jalan Bukit Bintang',  'Kuala Lumpur', 'Malaysia'],
    ['NJR-SHA-001','22 Nanjing Road',       'Shanghai',     'China'],
    ['VRM-MIL-001','Via Roma 5',            'Milan',        'Italy'],
    ['MGR-BLR-001','MG Road',               'Bangalore',    'India'],
    ['BHF-MUC-001','Bahnhofstrasse 3',      'Munich',       'Germany'],
    ['MBT-SG-001', 'Marina Bay Tower',      'Singapore',    'Singapore'],
    ['LGR-ABJ-001','14 Lagos Road',         'Abuja',        'Nigeria'],
    ['RDR-PAR-001','Rue de Rivoli',         'Paris',        'France'],
    ['FRS-BER-001','Friedrichstrasse 44',   'Berlin',       'Germany'],
    ['BRL-LDN-001','Brick Lane',            'London',       'UK'],
  ]);

  // ── cabin_service_log ──────────────────────────────────────
  ins(db, 'cabin_service_log', [
    ['CSL-001','23:08','All zones','Pre-departure safety demonstration completed. Seat belt signs activated.','CREW-01','—'],
    ['CSL-002','00:15','All zones','Meal service commenced. Options: chicken or vegetarian. Beverage trolley follows.','CREW-02','—'],
    ['CSL-003','00:48','All zones','Meal service completed. All 12 passengers served. No special requests noted.','CREW-02','—'],
    ['CSL-004','01:10','Row 3',    'Seat 3A requested premium beverage. Booking upgrade verified: CATERING_UPG: BCLASS-PREMIUM. Woodford Reserve bourbon prepared.','CREW-03','Upgrade confirmed against booking ref BK-20240304-007'],
    ['CSL-005','01:17','Row 3',    'Beverage delivered to Row 3. Bourbon placed at Seat 3C on request of Seat 3A. Seat 3C accepted.','CREW-03','—'],
    ['CSL-006','01:45','All zones','Second beverage round commenced.','CREW-02','—'],
    ['CSL-007','01:58','All zones','Second beverage round completed.','CREW-02','—'],
    ['CSL-008','02:05','Row 3',    'Call button activated at Seat 3C. Passenger reported dizziness and nausea. Seat 3A advised crew of prior motion sickness history. Blanket provided. No further action taken.','CREW-03','No medical log filed. Crew withdrew at adjacent passenger request.'],
    ['CSL-009','02:10','All zones','No service requests logged. Cabin unusually quiet — no activations across all rows for remainder of service window.','CREW-01','—'],
    ['CSL-010','02:15','All zones','Cabin lights dimmed. Rest period initiated per standard schedule.','CREW-01','—'],
    ['CSL-011','01:33','Row 9',    'Seat 9C requested warm water, no ice. Delivered. Diplomatic protocol note logged.','CREW-02','—'],
  ]);

  // ── passport_database ──────────────────────────────────────
  ins(db, 'passport_database', [
    ['P12345678', 'James Whitfield',   'British',  '1978-04-12','VALID','Previous travel: Islamabad 2023, Tehran 2022'],
    ['M87654321', 'Aisha Binte Rahman','Malaysian','1990-08-23','VALID', null],
    ['G11223344', 'Chen Wei',          'Chinese',  '1985-11-01','VALID', null],
    ['YA9988776', 'Marco Ferretti',    'Italian',  '1992-02-14','VALID', null],
    ['Z55667788', 'Priya Nair',        'Indian',   '1994-07-30','VALID', null],
    ['E22334455', 'Thomas Brunner',    'German',   '1980-09-05','VALID', null],
    ['SP778899AA','Elena Vasquez',     'Spanish',  '1986-03-17','VALID','Previous entry: Singapore 2024-03-01'],
    ['A09988761', 'David Okonkwo',     'Nigerian', '1975-12-20','VALID','⚠ Passport renewal flagged: issued 2024-01-15'],
    ['09CE88312', 'Sophie Leroux',     'French',   '1998-05-09','VALID', null],
    ['CF3312908', 'Hannah Schreiber',  'German',   '1991-01-25','VALID','⚠ TRAVEL RECORD: Berlin conf 2024-03-15'],
    ['M44556677', 'Raj Patel',         'British',  '1988-06-11','VALID', null],
  ]);

  // ── fuel_purchase_records ──────────────────────────────────
  ins(db, 'fuel_purchase_records', [
    ['FR-2024-0381','MR-398','2024-03-10',45200,'Jet-A1','SkyFuel Sdn Bhd','INV-39921',44100,'Normal ops'],
    ['FR-2024-0382','MR-399','2024-03-11',43800,'Jet-A1','SkyFuel Sdn Bhd','INV-39944',43200,'Normal ops'],
    ['FR-2024-0383','MR-401','2024-03-12',44500,'Jet-A1','SkyFuel Sdn Bhd','INV-39978',43800,'Normal ops'],
    ['FR-2024-0384','MR-402','2024-03-13',46100,'Jet-A1','SkyFuel Sdn Bhd','INV-40012',45200,'Normal ops'],
    ['FR-2024-0385','MR-403','2024-03-14',44900,'Jet-A1','SkyFuel Sdn Bhd','INV-40033',44300,'Normal ops'],
    ['FR-2024-0386','MR-404','2024-03-15',62400,'Jet-A1','SkyFuel Sdn Bhd','INV-40051',46200,null],
  ]);

  // ── official_crash_report (key-value) ─────────────────────
  ins(db, 'official_crash_report', [
    ['Declared crash location',    '12.3456°S, 96.8712°E (Indian Ocean)'],
    ['Fuel on board at departure (lbs)', '101854'],
    ['Estimated burn rate (lbs/hr)',     '12677'],
    ['Flight duration before crash (hrs)','7.2'],
    ['Estimated fuel consumed (lbs)',    '91274.4'],
    ['Fuel remaining at crash (lbs)',    '10579.6'],
    ['Filed by',  'Meridian Air Holdings — 36 hours after disappearance'],
    ['Investigator Note', 'Compare declared departure fuel with Layer 3 purchase records. Cross-reference with flight telemetry duration.'],
  ]);

  // ── atc_logs ───────────────────────────────────────────────
  ins(db, 'atc_logs', [
    ['ATC-001','2024-03-15','23:02:11','KL_APPROACH',   'MR404','121.9','OUTBOUND','MR404, runway 32L, cleared for takeoff, winds 180 at 8.',null],
    ['ATC-002','2024-03-15','23:04:45','KL_APPROACH',   'MR404','121.9','OUTBOUND','MR404, contact departure on 124.2. Good night.',null],
    ['ATC-003','2024-03-15','23:05:02','KL_DEPARTURE',  'MR404','124.2','OUTBOUND','MR404, radar contact, climb FL350, direct IGARI.',null],
    ['ATC-004','2024-03-15','23:31:18','KL_DEPARTURE',  'MR404','124.2','OUTBOUND','MR404, contact Lumpur Control 132.6.',null],
    ['ATC-005','2024-03-15','23:31:40','KL_CONTROL',    'MR404','132.6','OUTBOUND','MR404, Lumpur Control, FL350, MASED then IGARI.',null],
    ['ATC-006','2024-03-16','00:19:29','KL_CONTROL',    'MR404','132.6','OUTBOUND','MR404, contact Ho Chi Minh 120.9. Goodnight.',null],
    ['ATC-007','2024-03-16','00:19:50','HCMC_CONTROL',  'MR404','120.9','OUTBOUND','MR404, Ho Chi Minh, radar contact, maintain FL350.',null],
    ['ATC-008','2024-03-16','01:44:12','HCMC_CONTROL',  'MR404','120.9','OUTBOUND','MR404, position report please.',null],
    ['ATC-009','2024-03-16','01:45:00','HCMC_CONTROL',  'MR404','120.9','INBOUND', 'MR404, FL350, estimating IGARI at 0156. Be advised, minor turbulence reported ahead by SQ447.',null],
    ['ATC-010','2024-03-16','01:57:04','HCMC_CONTROL',  'MR404','120.9','OUTBOUND','MR404, contact Singapore Control 132.4.',null],
    ['ATC-011','2024-03-16','01:57:22','SG_CONTROL',    'MR404','132.4','INBOUND', 'MR404, Singapore Control, FL350, confirm squawk.',null],
    ['ATC-012','2024-03-16','01:58:00','SG_CONTROL',    'MR404','132.4','INBOUND', 'Roger, squawk 2157, ident.',null],
    ['ATC-013','2024-03-16','02:33:51','SG_CONTROL',    'MR404','132.4','INBOUND', 'MR404, position check, all good? We have a SIGMET for your sector, nothing severe.',null],
    ['ATC-014','2024-03-16','02:34:08','SG_CONTROL',    'MR404','132.4','INBOUND', 'Roger Singapore, MR404 FL350 nominal.',null],
    ['ATC-015','2024-03-16','02:38:19','SG_CONTROL',    'MR404','132.4','OUTBOUND','MR404, radio check, say again position.','NO RESPONSE'],
    ['ATC-016','2024-03-16','02:39:02','SG_CONTROL',    'MR404','132.4','OUTBOUND','MR404 MR404, Singapore Control, respond.','NO RESPONSE'],
    ['ATC-017','2024-03-16','02:39:45','SG_CONTROL',    'MR404','121.5','OUTBOUND','MR404, GUARD frequency, emergency check.','NO RESPONSE'],
    ['ATC-018','2024-03-16','02:41:33','BATAM_APPROACH','MR404','119.7','INBOUND', '[PARTIAL] ...requesting vectors to... [STATIC] ...November Foxtrot...','UNSCHEDULED CONTACT'],
    ['ATC-019','2024-03-16','02:42:10','BATAM_APPROACH','MR404','119.7','OUTBOUND','Aircraft on 119.7, identify yourself and intentions.',null],
    ['ATC-020','2024-03-16','02:42:28','BATAM_APPROACH','MR404','119.7','INBOUND', '[STATIC ONLY]','LAST LOGGED CONTACT'],
  ]);

  // ── insurance_claims ───────────────────────────────────────
  ins(db, 'insurance_claims', [
    ['CLM-001','Meridian Air Holdings','Hull & Liability',       'HULL-2019-MR',     '180,000,000','2024-03-17','2019-01-15','PENDING','Standard hull coverage. Aircraft age: 8 years.'],
    ['CLM-002','Meridian Air Holdings','Passenger Liability',    'PASS-2020-MR',      '96,000,000','2024-03-17','2020-03-01','PENDING','12 pax × $8M = $96M. Next of kin notifications pending.'],
    ['CLM-003','Meridian Air Holdings','Business Interruption',  'BINT-2021-MR',      '64,000,000','2024-03-17','2021-06-01','PENDING','Based on Q1-Q3 2023 revenue projections. 18-month interruption window.'],
    ['CLM-004','CORP-SG-0812-G',       'Private Life Insurance','PRIV-LIFE-2024-EV',  '45,000,000','2024-03-16','2024-03-04','PENDING','Key person coverage. Single named insured. Underwriter: LloydsBridge Private.'],
    ['CLM-005','CORP-SG-0812-G',       'Cargo Insurance',       'CARGO-2024-MR4',    '12,500,000', '2024-03-16','2024-03-04','PENDING','Cargo valuation based on shipper declaration. Contents: electronic media. Ref CGO-005.'],
  ]);

  // ── corporate_registry (key-value) ────────────────────────
  ins(db, 'corporate_registry', [
    ['Registered Name',                   'CORP-SG-0812-G'],
    ['Registration Number',               'UEN-202400812G'],
    ['Incorporation Date',                '2024-01-08'],
    ['Registered Address',                'Unit 4B, MBT-SG-001, Singapore'],
    ['Business Activity',                 'Investment Holding'],
    ['Director (Nominee)',                '[REDACTED — Court Order 2024-03-19-SG pending]'],
    ['Shareholder (100%)',                'Meridian Holdings International BV'],
    ["Meridian Holdings Int'l BV — Country",  'Netherlands (BV registered Amsterdam)'],
    ["Meridian Holdings Int'l BV — Director", 'Viktor Zoltan Kraus'],
    ['Viktor Zoltan Kraus — Title',       'Group CEO, Meridian Air Holdings'],
    ['Viktor Zoltan Kraus — Address on Record', 'Unit 4B, MBT-SG-001, Singapore'],
  ]);

  // ── cargo_manifest ─────────────────────────────────────────
  ins(db, 'cargo_manifest', [
    ['CGO-001','Commercial Electronics',  '345',           '345',  'Lenovo (M) Sdn Bhd','SYD Electronics Dist.','AWB-7712-A','Standard Bay',      null],
    ['CGO-002','Frozen Seafood',          '520',           '520',  'Oceanus Foods',      'Sydney Fish Market',   'AWB-7713-B','Refrigerated Bay',  null],
    ['CGO-003','Pharmaceutical Samples', '88',            '88',   'MedAsia Corp',       'UNSW Research Lab',    'AWB-7714-C','Standard Bay',      null],
    ['CGO-004','Automotive Parts',        '1240',          '1240', 'Proton Holdings',    'Brisbane Auto',        'AWB-7715-D','Heavy Bay',         null],
    ['CGO-005','Electronic Media Storage','[NOT DECLARED]','380',  'CORP-SG-0812-G',    '[NOT DECLARED]',       'NO AWB',    'Bay 7 (Side Access)','No AWB on file'],
  ]);

  // ── cargo_cctv ─────────────────────────────────────────────
  ins(db, 'cargo_cctv', [
    ['CAM-001', '2024-03-14 18:23:11','Main Gate',           'STAFF-221', 'Authorized cargo vehicle entry — Lenovo shipment'],
    ['CAM-002', '2024-03-14 19:45:00','Bay 3',               'STAFF-334', 'Refrigerated unit loaded — Oceanus Foods'],
    ['CAM-003', '2024-03-14 20:55:30','Bay 4',               'STAFF-221', 'Heavy cargo — automotive parts loaded, Bay 4'],
    ['CAM-004', '2024-03-14 21:02:00','Main Gate',           'STAFF-221', 'All authorized personnel departed. Gate locked.'],
    ['CAM-004B','2024-03-14 22:44:00','Bay 2',               'STAFF-119', 'Unscheduled maintenance check — aircon unit Bay 2. Authorised ref MAINT-2024-0314.'],
    ['CAM-005', '2024-03-15 01:17:44','Side Access — Bay 7', 'UNKNOWN',   '⚠ Unidentified vehicle entered via Bay 7 side access. 2 personnel, no ID. No plates visible.'],
    ['CAM-006', '2024-03-15 01:19:02','Bay 7',               'UNKNOWN',   '⚠ Large container transferred into aircraft hold. No manifest entry created.'],
    ['CAM-007', '2024-03-15 01:31:55','Side Access — Bay 7', 'UNKNOWN',   '⚠ Vehicle departed via side access. Side gate left unsecured.'],
    ['CAM-008', '2024-03-15 01:33:10','Bay 7',               'UNKNOWN',   '⚠ CAMERA RECORDING INTERRUPTED. No footage 01:33–04:50 UTC.'],
    ['CAM-009', '2024-03-15 04:50:12','Bay 7',               'CCTV_SYS',  'Camera restored automatically. Bay 7 empty.'],
    ['CAM-010', '2024-03-15 07:30:00','Main Gate',           'STAFF-112', 'Standard crew arrival for Flight 404'],
  ]);

  // ── entity_reference ───────────────────────────────────────
  ins(db, 'entity_reference', [
    ['CORP-SG-0812-G','Nexum Capital Partners Ltd',          'Singapore',  '2024-01-08','Investment Holding'],
    ['CORP-NL-1987-M','Meridian Holdings International BV',  'Netherlands','1987-06-01','Parent Holding Co'],
    ['CORP-MY-2001-R','Meridian Air Holdings Sdn Bhd',       'Malaysia',   '2001-03-14','Airline Operating Co'],
    ['CORP-SG-0334-F','SkyFuel Singapore Pte Ltd',           'Singapore',  '2003-11-22','Fuel Supplier'],
    ['CORP-MY-1998-T','SkyFuel Sdn Bhd',                     'Malaysia',   '1998-07-15','Fuel Supplier'],
    ['CORP-AU-2011-Z','Pacific Freight Holdings Ltd',         'Australia',  '2011-04-09','Logistics Co'],
    ['CORP-SG-0091-B','Harbour Gate Consulting Pte Ltd',      'Singapore',  '2015-08-30','Consulting Co'],
    ['CORP-SG-0444-X','Stratos Aviation Consulting Pte Ltd',  'Singapore',  '2019-03-01','Aviation Consulting'],
    ['CORP-MY-2024-J','Batam Freight Solutions Sdn Bhd',      'Malaysia',   '2024-02-01','Logistics Co'],
  ]);

  // ── autopsy_report (key-value with notes) ─────────────────
  ins(db, 'autopsy_report', [
    ['Case Reference',         'BME-2024-0318-EV',              '—'],
    ['Subject — Full Name',    '[REDACTED — Pending next-of-kin notification]', 'Identity pending formal verification'],
    ['Subject — Nationality',  '[REDACTED]',                    '—'],
    ['Subject — Date of Birth','[REDACTED]',                    '—'],
    ['Date of Examination',    '18 March 2024',                 '3 days after disappearance of MR-404'],
    ['Examining Officer',      'Dr. K. Ramachandran',           'Batam Regional Medical Examiner'],
    ['Location of Discovery',  'Warehouse Unit 7B, Batam Industrial Zone, Batam Island, Indonesia', 'Unlisted facility — no registered owner'],
    ['Time of Discovery',      '16 March 2024, approx. 09:30 UTC', 'Anonymous tipoff to local authority'],
    ['Estimated Time of Death','16 March 2024, 03:00–05:00 UTC','—'],
    ['Cause of Death',         'Blunt force trauma — single impact, posterior cranial region', 'Manner: Homicide'],
    ['Secondary Finding',      'Sedative compound detected in bloodstream', 'See Toxicology_Report sheet'],
    ['Defensive Wounds',       'None',                          '—'],
    ['Restraint Marks',        'Ligature marks present, both wrists', 'Pattern consistent with zip-tie restraint'],
    ['Pre-existing Condition', 'Cardiac — mitral valve prolapse (Grade 1)', 'Non-contributory. Prescribed beta-blocker.'],
    ['Additional Notes',       'Subject found seated, south wall. Personal effects present. See Evidence_Log sheet.', '—'],
  ]);

  // ── toxicology_report ──────────────────────────────────────
  ins(db, 'toxicology_report', [
    ['Flunitrazepam',       'POSITIVE','0.08 mg/L',       'CNS depressant. Rapid sedation, muscle relaxation, anterograde amnesia. Colourless and tasteless in solution.','Estimated ingestion: 01:30–02:00 UTC. Concentration consistent with in-flight administration.'],
    ['Ethanol (Alcohol)',   'TRACE',   '0.01% BAC',       'Negligible. Consistent with a single alcoholic drink.','Approx. 01:00–02:00 UTC'],
    ['Caffeine',            'POSITIVE','Standard range',  'Non-significant.','—'],
    ['Opioids (full panel)','NEGATIVE','—',               '—','—'],
    ['Amphetamines',        'NEGATIVE','—',               '—','—'],
    ['Cocaine / Metabolites','NEGATIVE','—',              '—','—'],
    ['Beta-blocker (Metoprolol)','POSITIVE','Therapeutic range','Consistent with prescribed cardiac medication. Non-contributory.','Regular dosing — pre-existing condition'],
    ['ANALYST NOTE',        '—',       '—',               'Flunitrazepam detection window: 12–72 hours post-ingestion. Aircraft cabins pressurised to 6,000–8,000 ft equivalent — alters drug absorption thresholds, producing faster onset and deeper sedation at lower doses than ground-level administration.','—'],
  ]);

  // ── evidence_log ───────────────────────────────────────────
  ins(db, 'evidence_log', [
    ['EV-001','Press Credential',        'Issuing organisation: TGD Media Group KL. Title: Bureau Chief, Kuala Lumpur. Name field: water-damaged, partially illegible.','Recovered'],
    ['EV-002','Boarding Pass',           'Meridian Air MR-404. Seat: 3C. Route: WMKK–YSSY. Date: 15 March 2024. Name field present.','Recovered'],
    ['EV-003','Laptop — 13" MacBook Pro','Last file accessed: KV_EXPOSE_FINAL_DRAFT.docx — file subsequently deleted. Hard drive physically intact. Forensic recovery attempted.','Recovered — file deleted'],
    ['EV-004','Laptop Bag',              'Contents: power adapter, handwritten notebook (editorial notes), 2x pens. External drive compartment open and empty.','Recovered — drive compartment empty'],
    ['EV-005','Mobile Phone',            'Screen locked. SIM card not present. Unable to access contacts or communications.','Recovered — SIM absent'],
    ['EV-006','Medication Bottle',       'Label: Metoprolol 25mg. Prescribed by Dr. Anand Raj, KL General Hospital. Indication: mitral valve prolapse. Bottle full — last dose not taken.','Recovered'],
  ]);
}
