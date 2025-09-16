"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Shield, Clock, Check, X } from "lucide-react";

type PortStatus = "open" | "closed" | "filtered";

interface PortResult {
  port: number;
  status: PortStatus;
  service?: string;
}

export default function PortScanner() {
  const [target, setTarget] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [results, setResults] = useState<PortResult[]>([]);
  const [error, setError] = useState("");
  const [isValid, setIsValid] = useState(true);

  // Validate IP address or hostname
  const validateTarget = (value: string) => {
    const ipRegex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    const hostnameRegex = /^[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?)*$/;
    return ipRegex.test(value) || hostnameRegex.test(value);
  };

  const handleTargetChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTarget(value);
    setIsValid(value === "" || validateTarget(value));
    if (error) setError("");
  };

  const startScan = () => {
    if (!target) {
      setError("Please enter a target IP or hostname");
      return;
    }

    if (!isValid) {
      setError("Please enter a valid IP address or hostname");
      return;
    }

    setIsScanning(true);
    setError("");
    setResults([]);

    // Simulate port scanning with mock data
    setTimeout(() => {
      const mockResults: PortResult[] = [
        { port: 21, status: "open", service: "FTP" },
        { port: 22, status: "open", service: "SSH" },
        { port: 23, status: "closed" },
        { port: 25, status: "open", service: "SMTP" },
        { port: 53, status: "open", service: "DNS" },
        { port: 80, status: "open", service: "HTTP" },
        { port: 110, status: "closed" },
        { port: 143, status: "filtered" },
        { port: 443, status: "open", service: "HTTPS" },
        { port: 993, status: "filtered" },
        { port: 995, status: "closed" },
        { port: 3306, status: "open", service: "MySQL" },
        { port: 5432, status: "filtered" },
        { port: 8080, status: "open", service: "HTTP Proxy" },
      ];
      setResults(mockResults);
      setIsScanning(false);
    }, 2000);
  };

  const getStatusColor = (status: PortStatus) => {
    switch (status) {
      case "open": return "text-green-600";
      case "closed": return "text-red-600";
      case "filtered": return "text-yellow-600";
      default: return "text-gray-600";
    }
  };

  const getStatusIcon = (status: PortStatus) => {
    switch (status) {
      case "open": return <Check className="w-4 h-4 text-green-600" />;
      case "closed": return <X className="w-4 h-4 text-red-600" />;
      case "filtered": return <Shield className="w-4 h-4 text-yellow-600" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold flex items-center justify-center gap-2">
            <Shield className="w-8 h-8 text-blue-600" />
            Port Scanner
          </CardTitle>
          <CardDescription>
            Scan network ports to identify open services and potential vulnerabilities
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="target" className="text-lg font-medium">
              Target IP Address or Hostname
            </Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Input
                  id="target"
                  placeholder="e.g., 192.168.1.1 or example.com"
                  value={target}
                  onChange={handleTargetChange}
                  className={`pr-10 ${!isValid ? "border-red-500" : ""}`}
                  disabled={isScanning}
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              </div>
              <Button 
                onClick={startScan} 
                disabled={isScanning}
                className="px-6"
              >
                {isScanning ? (
                  <>
                    <Clock className="w-4 h-4 mr-2 animate-spin" />
                    Scanning...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4 mr-2" />
                    Scan
                  </>
                )}
              </Button>
            </div>
            {!isValid && (
              <p className="text-sm text-red-500">Please enter a valid IP address or hostname</p>
            )}
            {error && (
              <p className="text-sm text-red-500">{error}</p>
            )}
          </div>

          {isScanning && (
            <div className="text-center py-8">
              <div className="inline-flex items-center justify-center mb-4">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <p className="text-lg font-medium">Scanning ports on {target}...</p>
              <p className="text-gray-500">This may take a few moments</p>
            </div>
          )}

          {results.length > 0 && !isScanning && (
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-semibold">Scan Results</h3>
                <span className="text-sm text-gray-500">
                  {results.filter(r => r.status === "open").length} open ports found
                </span>
              </div>
              
              <div className="border rounded-lg overflow-hidden">
                <div className="grid grid-cols-12 bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600 border-b">
                  <div className="col-span-3">Port</div>
                  <div className="col-span-3">Status</div>
                  <div className="col-span-6">Service</div>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {results.map((result, index) => (
                    <div 
                      key={index} 
                      className="grid grid-cols-12 px-4 py-3 border-b last:border-b-0 hover:bg-gray-50"
                    >
                      <div className="col-span-3 font-mono font-medium">
                        {result.port}
                      </div>
                      <div className="col-span-3 flex items-center gap-2">
                        {getStatusIcon(result.status)}
                        <span className={getStatusColor(result.status)}>
                          {result.status.charAt(0).toUpperCase() + result.status.slice(1)}
                        </span>
                      </div>
                      <div className="col-span-6">
                        {result.service || "Unknown"}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-wrap gap-2 text-sm">
                <div className="flex items-center gap-1">
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Open</span>
                </div>
                <div className="flex items-center gap-1">
                  <X className="w-4 h-4 text-red-600" />
                  <span>Closed</span>
                </div>
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4 text-yellow-600" />
                  <span>Filtered</span>
                </div>
              </div>
            </div>
          )}

          {!isScanning && results.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Shield className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>Enter a target and click Scan to begin port scanning</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
