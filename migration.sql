CREATE TABLE IF NOT EXISTS affiliates(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,email TEXT UNIQUE,whatsapp TEXT,password_hash TEXT,salt TEXT,code TEXT UNIQUE,bank TEXT,account_number TEXT,account_name TEXT,status TEXT DEFAULT 'active',created_at TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS affiliate_sessions(token_hash TEXT PRIMARY KEY,affiliate_id INTEGER,expires_at TEXT);
CREATE TABLE IF NOT EXISTS affiliate_payouts(id INTEGER PRIMARY KEY AUTOINCREMENT,affiliate_id INTEGER,amount INTEGER,week TEXT,status TEXT DEFAULT 'paid',paid_at TEXT DEFAULT CURRENT_TIMESTAMP);
