package main

import (
	"log"
	"net/http"
	"net/http/httputil"
	"net/url"
)

func main() {

	InitDB()

	targetURL := "http://localhost:5173" 
	target, err := url.Parse(targetURL)
	if err != nil {
		log.Fatal("Error parsing target URL:", err)
	}

	proxy := httputil.NewSingleHostReverseProxy(target)

	http.Handle("/", SecurityMiddleware(proxy))

	port := ":8080"
	log.Printf("Firewall Proxy starting on port %s, forwarding to %s", port, targetURL)
	log.Printf("Test WAF with: curl \"http://localhost%s/?q=OR 1=1\"", port)
	
	if err := http.ListenAndServe(port, nil); err != nil {
		log.Fatal("Server failed to start:", err)
	}
}