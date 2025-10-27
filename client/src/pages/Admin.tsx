import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { AlertCircle, Check, Clock, XCircle, DollarSign, Users, FileText } from "lucide-react";
import type { EmergencyReport, Donation, Volunteer } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Admin() {
  const [selectedReport, setSelectedReport] = useState<string | null>(null);
  const [reportStatus, setReportStatus] = useState<string>("");
  const [adminNotes, setAdminNotes] = useState("");
  const { toast } = useToast();

  const { data: reports = [], isLoading: reportsLoading } = useQuery<EmergencyReport[]>({
    queryKey: ["/api/emergency-reports"],
  });

  const { data: donations = [], isLoading: donationsLoading } = useQuery<Donation[]>({
    queryKey: ["/api/donations"],
  });

  const { data: volunteers = [], isLoading: volunteersLoading } = useQuery<Volunteer[]>({
    queryKey: ["/api/volunteers"],
  });

  const updateReportMutation = useMutation({
    mutationFn: async ({ id, status, notes }: { id: string; status: string; notes: string }) => {
      return await apiRequest("PATCH", `/api/emergency-reports/${id}`, { status, adminNotes: notes });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/emergency-reports"] });
      toast({ title: "Report updated successfully" });
      setSelectedReport(null);
      setReportStatus("");
      setAdminNotes("");
    },
  });

  const updateVolunteerMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      return await apiRequest("PATCH", `/api/volunteers/${id}`, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/volunteers"] });
      toast({ title: "Volunteer status updated" });
    },
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "in-progress":
        return <AlertCircle className="w-4 h-4" />;
      case "resolved":
        return <Check className="w-4 h-4" />;
      case "closed":
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-500";
      case "in-progress":
        return "bg-blue-500";
      case "resolved":
        return "bg-green-500";
      case "closed":
        return "bg-gray-500";
      default:
        return "bg-gray-500";
    }
  };

  const totalDonations = donations.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <section className="py-12 sm:py-16 bg-background flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display font-bold text-3xl sm:text-4xl mb-8" data-testid="text-admin-title">
            Admin Dashboard
          </h1>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Emergency Reports</CardTitle>
                <AlertCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-reports-count">{reports.length}</div>
                <p className="text-xs text-muted-foreground">
                  {reports.filter(r => r.status === "pending").length} pending
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Donations</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-donations-total">₹{totalDonations.toLocaleString()}</div>
                <p className="text-xs text-muted-foreground">
                  {donations.length} donations received
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Volunteers</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold" data-testid="text-volunteers-count">{volunteers.length}</div>
                <p className="text-xs text-muted-foreground">
                  {volunteers.filter(v => v.status === "pending").length} pending approval
                </p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="reports" className="space-y-6">
            <TabsList>
              <TabsTrigger value="reports" data-testid="tab-reports">
                <FileText className="w-4 h-4 mr-2" />
                Emergency Reports
              </TabsTrigger>
              <TabsTrigger value="donations" data-testid="tab-donations">
                <DollarSign className="w-4 h-4 mr-2" />
                Donations
              </TabsTrigger>
              <TabsTrigger value="volunteers" data-testid="tab-volunteers">
                <Users className="w-4 h-4 mr-2" />
                Volunteers
              </TabsTrigger>
            </TabsList>

            <TabsContent value="reports" className="space-y-4">
              {reportsLoading ? (
                <Card>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground">Loading reports...</p>
                  </CardContent>
                </Card>
              ) : reports.length === 0 ? (
                <Card>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground">No emergency reports found.</p>
                  </CardContent>
                </Card>
              ) : (
                reports.map((report) => (
                  <Card key={report.id} data-testid={`card-report-${report.id}`}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg" data-testid={`text-report-name-${report.id}`}>
                            {report.name}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">{report.email} • {report.phone}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className={getStatusColor(report.status)}>
                            {getStatusIcon(report.status)}
                            <span className="ml-1 text-white">{report.status}</span>
                          </Badge>
                          <Badge variant={
                            report.urgency === "critical" ? "destructive" :
                            report.urgency === "high" ? "destructive" :
                            report.urgency === "medium" ? "default" : "secondary"
                          }>
                            {report.urgency}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <p className="text-sm font-medium mb-1">Location:</p>
                        <p className="text-sm text-muted-foreground">{report.location}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium mb-1">Description:</p>
                        <p className="text-sm text-muted-foreground">{report.description}</p>
                      </div>
                      {report.animalType && (
                        <div>
                          <p className="text-sm font-medium mb-1">Animal Type:</p>
                          <p className="text-sm text-muted-foreground">{report.animalType}</p>
                        </div>
                      )}
                      {report.adminNotes && (
                        <div>
                          <p className="text-sm font-medium mb-1">Admin Notes:</p>
                          <p className="text-sm text-muted-foreground">{report.adminNotes}</p>
                        </div>
                      )}
                      
                      {selectedReport === report.id ? (
                        <div className="space-y-4 pt-4 border-t">
                          <Select value={reportStatus} onValueChange={setReportStatus}>
                            <SelectTrigger data-testid="select-report-status">
                              <SelectValue placeholder="Select status" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pending">Pending</SelectItem>
                              <SelectItem value="in-progress">In Progress</SelectItem>
                              <SelectItem value="resolved">Resolved</SelectItem>
                              <SelectItem value="closed">Closed</SelectItem>
                            </SelectContent>
                          </Select>
                          
                          <Textarea
                            placeholder="Add admin notes..."
                            value={adminNotes}
                            onChange={(e) => setAdminNotes(e.target.value)}
                            data-testid="textarea-admin-notes"
                          />
                          
                          <div className="flex gap-2">
                            <Button
                              onClick={() => updateReportMutation.mutate({
                                id: report.id,
                                status: reportStatus,
                                notes: adminNotes
                              })}
                              disabled={!reportStatus || updateReportMutation.isPending}
                              data-testid="button-update-report"
                            >
                              Update Report
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => {
                                setSelectedReport(null);
                                setReportStatus("");
                                setAdminNotes("");
                              }}
                              data-testid="button-cancel-update"
                            >
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <Button
                          variant="outline"
                          onClick={() => {
                            setSelectedReport(report.id);
                            setReportStatus(report.status);
                            setAdminNotes(report.adminNotes || "");
                          }}
                          data-testid={`button-manage-${report.id}`}
                        >
                          Manage Report
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="donations" className="space-y-4">
              {donationsLoading ? (
                <Card>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground">Loading donations...</p>
                  </CardContent>
                </Card>
              ) : donations.length === 0 ? (
                <Card>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground">No donations found.</p>
                  </CardContent>
                </Card>
              ) : (
                donations.map((donation) => (
                  <Card key={donation.id} data-testid={`card-donation-${donation.id}`}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-semibold text-lg" data-testid={`text-donor-${donation.id}`}>
                            {donation.donorName}
                          </h3>
                          <p className="text-sm text-muted-foreground">{donation.mobileNumber}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Transaction: {donation.transactionNumber}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-600" data-testid={`text-amount-${donation.id}`}>
                            ₹{donation.amount.toLocaleString()}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(donation.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="volunteers" className="space-y-4">
              {volunteersLoading ? (
                <Card>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground">Loading volunteers...</p>
                  </CardContent>
                </Card>
              ) : volunteers.length === 0 ? (
                <Card>
                  <CardContent className="p-6">
                    <p className="text-muted-foreground">No volunteers found.</p>
                  </CardContent>
                </Card>
              ) : (
                volunteers.map((volunteer) => (
                  <Card key={volunteer.id} data-testid={`card-volunteer-${volunteer.id}`}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg" data-testid={`text-volunteer-name-${volunteer.id}`}>
                            {volunteer.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">{volunteer.email} • {volunteer.phone}</p>
                          <p className="text-sm text-muted-foreground mt-1">City: {volunteer.city}</p>
                          <p className="text-sm text-muted-foreground">Availability: {volunteer.availability}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {volunteer.skills.map((skill, idx) => (
                              <Badge key={idx} variant="secondary">{skill}</Badge>
                            ))}
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Badge variant={
                            volunteer.status === "approved" ? "default" :
                            volunteer.status === "rejected" ? "destructive" : "secondary"
                          }>
                            {volunteer.status}
                          </Badge>
                          {volunteer.status === "pending" && (
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                onClick={() => updateVolunteerMutation.mutate({
                                  id: volunteer.id,
                                  status: "approved"
                                })}
                                disabled={updateVolunteerMutation.isPending}
                                data-testid={`button-approve-${volunteer.id}`}
                              >
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => updateVolunteerMutation.mutate({
                                  id: volunteer.id,
                                  status: "rejected"
                                })}
                                disabled={updateVolunteerMutation.isPending}
                                data-testid={`button-reject-${volunteer.id}`}
                              >
                                Reject
                              </Button>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <Footer />
    </div>
  );
}
