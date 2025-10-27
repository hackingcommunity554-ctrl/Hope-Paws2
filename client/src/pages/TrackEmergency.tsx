import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Search, AlertCircle, Check, Clock, XCircle, MapPin, Phone, Mail } from "lucide-react";
import type { EmergencyReport } from "@shared/schema";

export default function TrackEmergency() {
  const [searchEmail, setSearchEmail] = useState("");
  const [searchId, setSearchId] = useState("");
  const [lookupId, setLookupId] = useState<string | null>(null);
  
  const { data: allReports = [] } = useQuery<EmergencyReport[]>({
    queryKey: ["/api/emergency-reports"],
  });

  const { data: report, isLoading } = useQuery<EmergencyReport>({
    queryKey: [`/api/emergency-reports/${lookupId}`],
    enabled: !!lookupId,
  });

  const filteredReports = searchEmail 
    ? allReports.filter(r => r.email.toLowerCase() === searchEmail.toLowerCase())
    : [];

  const handleSearch = () => {
    if (searchId) {
      setLookupId(searchId);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-5 h-5" />;
      case "in-progress":
        return <AlertCircle className="w-5 h-5" />;
      case "resolved":
        return <Check className="w-5 h-5" />;
      case "closed":
        return <XCircle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500 text-white";
      case "in-progress":
        return "bg-blue-500 text-white";
      case "resolved":
        return "bg-green-500 text-white";
      case "closed":
        return "bg-gray-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getStatusDescription = (status: string) => {
    switch (status) {
      case "pending":
        return "Your report has been received and is awaiting review.";
      case "in-progress":
        return "Our team is actively working on your case.";
      case "resolved":
        return "The emergency has been resolved successfully.";
      case "closed":
        return "This case has been closed.";
      default:
        return "Status unknown.";
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <section className="py-12 sm:py-16 bg-background flex-1">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <AlertCircle className="w-16 h-16 mx-auto mb-4 text-primary" />
            <h1 className="font-display font-bold text-3xl sm:text-4xl mb-4" data-testid="text-track-title">
              Track Your Emergency Report
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Check the status of your emergency report and see updates from our team.
            </p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Search Your Report</CardTitle>
              <CardDescription>
                Enter your report ID or email address to check the status
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <Input
                    placeholder="Enter Report ID"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    data-testid="input-report-id"
                  />
                </div>
                <Button onClick={handleSearch} disabled={!searchId || isLoading} data-testid="button-search">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>
              
              <div className="text-center text-sm text-muted-foreground">or</div>
              
              <div>
                <Input
                  placeholder="Enter your email address"
                  value={searchEmail}
                  onChange={(e) => setSearchEmail(e.target.value)}
                  type="email"
                  data-testid="input-email"
                />
              </div>
            </CardContent>
          </Card>

          {report && (
            <Card data-testid="card-report-details">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl mb-2">Report Details</CardTitle>
                    <p className="text-sm text-muted-foreground">Report ID: {report.id}</p>
                  </div>
                  <Badge className={getStatusColor(report.status)} data-testid="badge-status">
                    {getStatusIcon(report.status)}
                    <span className="ml-2">{report.status}</span>
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <Alert>
                  <AlertDescription className="text-base" data-testid="text-status-description">
                    {getStatusDescription(report.status)}
                  </AlertDescription>
                </Alert>

                <div className="grid gap-4">
                  <div>
                    <h3 className="font-semibold mb-2">Reporter Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>{report.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>{report.phone}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Location</h3>
                    <div className="flex items-start gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                      <span>{report.location}</span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">Emergency Details</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex gap-2">
                        <span className="font-medium">Urgency:</span>
                        <Badge variant={
                          report.urgency === "critical" || report.urgency === "high" ? "destructive" :
                          report.urgency === "medium" ? "default" : "secondary"
                        }>
                          {report.urgency}
                        </Badge>
                      </div>
                      {report.animalType && (
                        <div>
                          <span className="font-medium">Animal Type: </span>
                          <span>{report.animalType}</span>
                        </div>
                      )}
                      <div>
                        <span className="font-medium">Description:</span>
                        <p className="mt-1 text-muted-foreground">{report.description}</p>
                      </div>
                    </div>
                  </div>

                  {report.adminNotes && (
                    <div>
                      <h3 className="font-semibold mb-2">Admin Notes</h3>
                      <Alert>
                        <AlertDescription data-testid="text-admin-notes">
                          {report.adminNotes}
                        </AlertDescription>
                      </Alert>
                    </div>
                  )}

                  <div className="text-xs text-muted-foreground">
                    <div>Submitted: {new Date(report.createdAt).toLocaleString()}</div>
                    <div>Last Updated: {new Date(report.updatedAt).toLocaleString()}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {searchEmail && filteredReports.length > 0 && (
            <div className="space-y-4">
              <h2 className="font-semibold text-xl">Your Reports</h2>
              {filteredReports.map((r) => (
                <Card key={r.id} data-testid={`card-report-${r.id}`}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <Badge className={getStatusColor(r.status)}>
                            {getStatusIcon(r.status)}
                            <span className="ml-2">{r.status}</span>
                          </Badge>
                          <Badge variant={
                            r.urgency === "critical" || r.urgency === "high" ? "destructive" :
                            r.urgency === "medium" ? "default" : "secondary"
                          }>
                            {r.urgency}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {r.location}
                        </p>
                        <p className="text-sm line-clamp-2 mb-2">{r.description}</p>
                        <p className="text-xs text-muted-foreground">
                          Submitted: {new Date(r.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setSearchId(r.id);
                          setLookupId(r.id);
                        }}
                        data-testid={`button-view-${r.id}`}
                      >
                        View Details
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {searchEmail && filteredReports.length === 0 && (
            <Alert>
              <AlertDescription>
                No reports found for this email address.
              </AlertDescription>
            </Alert>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
