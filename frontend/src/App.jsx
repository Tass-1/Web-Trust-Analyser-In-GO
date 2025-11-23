import React, { useState } from 'react';
import { Shield, Lock, Eye, AlertTriangle, CheckCircle, Search } from 'lucide-react';

export default function WebTrustAnalyzer() {
  const [url, setUrl] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (url) {
      setAnalyzing(true);
      setTimeout(() => setAnalyzing(false), 2000);
    }
  };

  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "SSL/TLS Verification",
      description: "Certificate validity and encryption strength"
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Security Analysis",
      description: "Vulnerability detection and risk assessment"
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Privacy Check",
      description: "Tracking scripts and data collection"
    },
    {
      icon: <AlertTriangle className="w-6 h-6" />,
      title: "Threat Detection",
      description: "Phishing and malicious content identification"
    }
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Header */}
      <header className="border-b border-neutral-800">
        <div className="w-full px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Shield className="w-6 h-6 text-neutral-400" />
              <span className="text-lg font-medium">Web Trust Analyzer</span>
            </div>
            <nav className="hidden md:flex gap-8">
              <a href="#features" className="text-sm text-neutral-400 hover:text-white transition">Features</a>
              <a href="#about" className="text-sm text-neutral-400 hover:text-white transition">About</a>
              <a href="#contact" className="text-sm text-neutral-400 hover:text-white transition">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full px-4 py-24">
        <div className="w-full mb-16">
          <h1 className="text-5xl md:text-6xl font-medium mb-6 leading-tight">
            Analyze website trust and security
          </h1>
          <p className="text-xl text-neutral-400">
            Check any website's security, privacy, and trustworthiness instantly
          </p>
        </div>

        {/* Search Bar */}
        <div className="w-200 mb-24">
          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-neutral-500 w-5 h-5" />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAnalyze()}
                placeholder="https://example.com"
                className="w-full pl-12 pr-4 py-4 bg-neutral-900 border border-neutral-800 rounded-lg text-white placeholder-neutral-500 focus:outline-none focus:border-neutral-700 transition"
              />
            </div>
            <button
              onClick={handleAnalyze}
              disabled={analyzing}
              className="px-6 py-4 bg-white text-black font-medium rounded-lg hover:bg-neutral-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {analyzing ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div id="features" className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 border border-neutral-800 rounded-lg hover:border-neutral-700 transition"
            >
              <div className="text-neutral-400 mb-4">{feature.icon}</div>
              <h3 className="text-lg font-medium mb-2">{feature.title}</h3>
              <p className="text-sm text-neutral-400">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="border border-neutral-800 rounded-lg p-8 mb-24">
          <h3 className="text-2xl font-medium mb-8">What we check</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "SSL Certificate", desc: "Valid encryption and secure connection" },
              { title: "Privacy Policy", desc: "Data handling and user rights" },
              { title: "Reputation Score", desc: "Domain age and trustworthiness" },
              { title: "Malware Scan", desc: "Malicious code and scripts" },
              { title: "Cookie Analysis", desc: "Tracking and third-party cookies" },
              { title: "Phishing Detection", desc: "Suspicious patterns and behavior" }
            ].map((item, idx) => (
              <div key={idx} className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-neutral-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-medium mb-1">{item.title}</h4>
                  <p className="text-sm text-neutral-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About Section */}
        <div id="about" className="w-full">
          <h3 className="text-3xl font-medium mb-6">Stay safe online</h3>
          <p className="text-neutral-400 mb-4 leading-relaxed">
            Web Trust Analyzer helps you make informed decisions about the websites you visit. Our comprehensive analysis provides insights into security, privacy, and trustworthiness so you can browse with confidence.
          </p>
          <p className="text-neutral-400 leading-relaxed">
            Whether you're shopping online, entering personal information, or just browsing, knowing a website's trust score can protect you from phishing, malware, and data breaches.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800">
        <div className="w-full px-4 py-12">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="w-5 h-5 text-neutral-400" />
            <span className="font-medium">Web Trust Analyzer</span>
          </div>
          <p className="text-sm text-neutral-500" id="contact">
            Protecting your online experience, one website at a time.
          </p>
        </div>
      </footer>
    </div>
  );
}