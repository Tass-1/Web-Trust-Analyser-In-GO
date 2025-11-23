package main

import (
	"log"
	"net/http"
	"net/url"
	"strings"
	"sync"
	"time"

	"golang.org/x/time/rate"
)

type IPRateLimiter struct {
	ips map[string]*rate.Limiter
	mu  sync.RWMutex
	r   rate.Limit
	b   int
}

func NewIPRateLimiter(r rate.Limit, b int) *IPRateLimiter {
	i := &IPRateLimiter{
		ips: make(map[string]*rate.Limiter),
		r:   r,
		b:   b,
	}

	go func() {
		for {
			time.Sleep(time.Minute)
			i.mu.Lock()
			for ip, limiter := range i.ips {

				_ = ip
				_ = limiter
			}
			i.mu.Unlock()
		}
	}()

	return i
}

func (i *IPRateLimiter) GetLimiter(ip string) *rate.Limiter {
	i.mu.Lock()
	defer i.mu.Unlock()

	limiter, exists := i.ips[ip]
	if !exists {

		limiter = rate.NewLimiter(i.r, i.b)
		i.ips[ip] = limiter
	}

	return limiter
}

var SQLInjectionKeywords = []string{
	"UNION SELECT", "OR 1=1", "DROP TABLE", "--", "javascript:", "<script>",
}

func isMalicious(input string) bool {
	upperInput := strings.ToUpper(input)
	for _, keyword := range SQLInjectionKeywords {
		if strings.Contains(upperInput, keyword) {
			return true
		}
	}
	return false
}

func SecurityMiddleware(next http.Handler) http.Handler {

	limiter := NewIPRateLimiter(1, 3)

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {

		ip := r.RemoteAddr

		l := limiter.GetLimiter(ip)
		if !l.Allow() {
			http.Error(w, "429 - Too Many Requests", http.StatusTooManyRequests)
			LogRequest(ip, r.URL.Path, r.Method, r.UserAgent(), "Blocked-RateLimit", true)
			return
		}

		decodedQuery, err := url.QueryUnescape(r.URL.RawQuery)
		if err != nil {

			decodedQuery = r.URL.RawQuery
		}

		if isMalicious(r.URL.Path) || isMalicious(decodedQuery) {
			log.Printf("WAF Block triggered for IP: %s", ip)
			http.Error(w, "403 - Forbidden: Malicious Content Detected", http.StatusForbidden)
			LogRequest(ip, r.URL.Path, r.Method, r.UserAgent(), "Blocked-WAF", true)
			return
		}

		LogRequest(ip, r.URL.Path, r.Method, r.UserAgent(), "Allowed", false)

		next.ServeHTTP(w, r)
	})
}
