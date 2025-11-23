package main

import (
	"database/sql"
	"log"
	"time"

	_ "github.com/mattn/go-sqlite3"
)

var DB *sql.DB

func InitDB() {
	var err error
	DB, err = sql.Open("sqlite3", "./events.db")
	if err != nil {
		log.Fatal("Failed to open database:", err)
	}

	query := `
	CREATE TABLE IF NOT EXISTS requests (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		timestamp DATETIME,
		client_ip TEXT,
		path TEXT,
		method TEXT,
		user_agent TEXT,
		status TEXT,
		blocked BOOLEAN
	);`

	_, err = DB.Exec(query)
	if err != nil {
		log.Fatal("Failed to create table:", err)
	}
	log.Println("Database initialized successfully.")
}

func LogRequest(clientIP, path, method, userAgent, status string, blocked bool) {
	go func() {
		stmt, err := DB.Prepare("INSERT INTO requests(timestamp, client_ip, path, method, user_agent, status, blocked) values(?,?,?,?,?,?,?)")
		if err != nil {
			log.Println("Error preparing log statement:", err)
			return
		}
		defer stmt.Close()

		_, err = stmt.Exec(time.Now(), clientIP, path, method, userAgent, status, blocked)
		if err != nil {
			log.Println("Error inserting log:", err)
		}
	}()
}
