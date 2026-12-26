DROP TABLE IF EXISTS entry_details;
--> statement-breakpoint
DROP TABLE IF EXISTS entries;
--> statement-breakpoint
CREATE TABLE chat_messages (id INTEGER PRIMARY KEY AUTOINCREMENT, role TEXT NOT NULL, text TEXT NOT NULL, created_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE ideas (id INTEGER PRIMARY KEY AUTOINCREMENT, idea TEXT NOT NULL, audience TEXT NOT NULL, goal TEXT NOT NULL, plan TEXT NOT NULL, created_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE research (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, source TEXT NOT NULL, evidence TEXT NOT NULL, risk TEXT NOT NULL, score INTEGER NOT NULL, created_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE tasks (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, due TEXT NOT NULL, priority TEXT NOT NULL, status TEXT NOT NULL, created_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE learning (id INTEGER PRIMARY KEY AUTOINCREMENT, topic TEXT NOT NULL, minutes INTEGER NOT NULL, note TEXT NOT NULL, created_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE metrics (id INTEGER PRIMARY KEY, invited INTEGER NOT NULL DEFAULT 0, registered INTEGER NOT NULL DEFAULT 0, connections INTEGER NOT NULL DEFAULT 0, gifts INTEGER NOT NULL DEFAULT 0, gift_value INTEGER NOT NULL DEFAULT 0, active INTEGER NOT NULL DEFAULT 0, learning_part INTEGER NOT NULL DEFAULT 0, growth INTEGER NOT NULL DEFAULT 0);
--> statement-breakpoint
CREATE TABLE submissions (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, contact TEXT NOT NULL, country TEXT NOT NULL, interest TEXT NOT NULL, message TEXT NOT NULL, created_at INTEGER NOT NULL);
