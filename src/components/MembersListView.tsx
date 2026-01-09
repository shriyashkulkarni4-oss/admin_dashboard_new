import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Search, Eye, TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";

// Mock member data
const mockMembers = [
  { 
    id: 1, 
    name: "Sita Devi", 
    trustScore: 92, 
    totalSavings: 18500, 
    outstandingLoan: 8200, 
    attendance: 93, 
    memberSince: "Jan 2024",
    status: "Active",
    trend: "up"
  },
  { 
    id: 2, 
    name: "Lakshmi Kulkarni", 
    trustScore: 88, 
    totalSavings: 22000, 
    outstandingLoan: 0, 
    attendance: 96, 
    memberSince: "Jan 2024",
    status: "Active",
    trend: "up"
  },
  { 
    id: 3, 
    name: "Radha Krishna", 
    trustScore: 95, 
    totalSavings: 31500, 
    outstandingLoan: 12000, 
    attendance: 98, 
    memberSince: "Feb 2024",
    status: "Active",
    trend: "up"
  },
  { 
    id: 4, 
    name: "Anjali Sharma", 
    trustScore: 85, 
    totalSavings: 16000, 
    outstandingLoan: 15000, 
    attendance: 89, 
    memberSince: "Mar 2024",
    status: "Active",
    trend: "stable"
  },
  { 
    id: 5, 
    name: "Priya Patel", 
    trustScore: 90, 
    totalSavings: 24500, 
    outstandingLoan: 5000, 
    attendance: 94, 
    memberSince: "Jan 2024",
    status: "Active",
    trend: "up"
  },
  { 
    id: 6, 
    name: "Meera Gupta", 
    trustScore: 78, 
    totalSavings: 13000, 
    outstandingLoan: 18000, 
    attendance: 82, 
    memberSince: "Apr 2024",
    status: "Active",
    trend: "down"
  },
  { 
    id: 7, 
    name: "Kavita Singh", 
    trustScore: 91, 
    totalSavings: 27000, 
    outstandingLoan: 10000, 
    attendance: 95, 
    memberSince: "Feb 2024",
    status: "Active",
    trend: "up"
  },
  { 
    id: 8, 
    name: "Sunita Rao", 
    trustScore: 87, 
    totalSavings: 19500, 
    outstandingLoan: 6500, 
    attendance: 91, 
    memberSince: "Jan 2024",
    status: "Active",
    trend: "stable"
  },
  { 
    id: 9, 
    name: "Deepa Nair", 
    trustScore: 93, 
    totalSavings: 28000, 
    outstandingLoan: 0, 
    attendance: 97, 
    memberSince: "Mar 2024",
    status: "Active",
    trend: "up"
  },
  { 
    id: 10, 
    name: "Rekha Desai", 
    trustScore: 82, 
    totalSavings: 15500, 
    outstandingLoan: 20000, 
    attendance: 86, 
    memberSince: "May 2024",
    status: "Active",
    trend: "stable"
  },
];

interface MembersListViewProps {
  onSelectMember: (memberId: number) => void;
}

export function MembersListView({ onSelectMember }: MembersListViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const getInitials = (name: string) => {
    return name.split(" ").map(n => n[0]).join("").toUpperCase();
  };

  const getTrustScoreColor = (score: number) => {
    if (score >= 90) return "text-green-700 bg-green-100 border-green-200";
    if (score >= 80) return "text-blue-700 bg-blue-100 border-blue-200";
    if (score >= 70) return "text-amber-700 bg-amber-100 border-amber-200";
    return "text-red-700 bg-red-100 border-red-200";
  };

  // Filter and sort members
  let filteredMembers = mockMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === "all" || member.status.toLowerCase() === filterStatus;
    return matchesSearch && matchesStatus;
  });

  // Sort members
  filteredMembers.sort((a, b) => {
    let comparison = 0;
    switch (sortBy) {
      case "name":
        comparison = a.name.localeCompare(b.name);
        break;
      case "trustScore":
        comparison = a.trustScore - b.trustScore;
        break;
      case "savings":
        comparison = a.totalSavings - b.totalSavings;
        break;
      case "loan":
        comparison = a.outstandingLoan - b.outstandingLoan;
        break;
      case "attendance":
        comparison = a.attendance - b.attendance;
        break;
      default:
        comparison = 0;
    }
    return sortOrder === "asc" ? comparison : -comparison;
  });

  const handleSort = (field: string) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortBy(field);
      setSortOrder("desc");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-gray-900">Members</h1>
          <p className="text-gray-600">Manage and view all SHG members</p>
        </div>
        <Button className="bg-teal-600 hover:bg-teal-700">
          + Add New Member
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">Total Members</p>
            <p className="text-3xl text-gray-900 mt-1">40</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">High Performers</p>
            <p className="text-3xl text-green-700 mt-1">30</p>
            <p className="text-xs text-gray-500 mt-1">Score {'>'} 85</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">Needs Attention</p>
            <p className="text-3xl text-amber-700 mt-1">8</p>
            <p className="text-xs text-gray-500 mt-1">Score {'<'} 80</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">Avg Attendance</p>
            <p className="text-3xl text-blue-700 mt-1">92%</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Members</CardTitle>
              <CardDescription>Browse and manage member profiles</CardDescription>
            </div>
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search members..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>

              {/* Status Filter */}
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>

              {/* Sort By */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="trustScore">Trust Score</SelectItem>
                  <SelectItem value="savings">Savings</SelectItem>
                  <SelectItem value="loan">Outstanding Loan</SelectItem>
                  <SelectItem value="attendance">Attendance</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead className="cursor-pointer" onClick={() => handleSort("trustScore")}>
                  <div className="flex items-center gap-1">
                    Trust Score
                    {sortBy === "trustScore" && (
                      <span className="text-xs">{sortOrder === "asc" ? "↑" : "↓"}</span>
                    )}
                  </div>
                </TableHead>
                <TableHead className="cursor-pointer text-right" onClick={() => handleSort("savings")}>
                  <div className="flex items-center justify-end gap-1">
                    Total Savings
                    {sortBy === "savings" && (
                      <span className="text-xs">{sortOrder === "asc" ? "↑" : "↓"}</span>
                    )}
                  </div>
                </TableHead>
                <TableHead className="cursor-pointer text-right" onClick={() => handleSort("loan")}>
                  <div className="flex items-center justify-end gap-1">
                    Outstanding Loan
                    {sortBy === "loan" && (
                      <span className="text-xs">{sortOrder === "asc" ? "↑" : "↓"}</span>
                    )}
                  </div>
                </TableHead>
                <TableHead className="cursor-pointer text-center" onClick={() => handleSort("attendance")}>
                  <div className="flex items-center justify-center gap-1">
                    Attendance
                    {sortBy === "attendance" && (
                      <span className="text-xs">{sortOrder === "asc" ? "↑" : "↓"}</span>
                    )}
                  </div>
                </TableHead>
                <TableHead>Trend</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredMembers.map((member) => (
                <TableRow key={member.id} className="cursor-pointer hover:bg-gray-50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-teal-100 text-teal-700">
                          {getInitials(member.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-gray-900">{member.name}</p>
                        <p className="text-xs text-gray-500">Since {member.memberSince}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getTrustScoreColor(member.trustScore)}>
                      {member.trustScore}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-gray-900">
                    ₹{member.totalSavings.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-right">
                    {member.outstandingLoan === 0 ? (
                      <span className="text-green-600">None</span>
                    ) : (
                      <span className="text-gray-900">₹{member.outstandingLoan.toLocaleString()}</span>
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    <span className={
                      member.attendance >= 95 
                        ? "text-green-700" 
                        : member.attendance >= 85 
                        ? "text-blue-700" 
                        : "text-amber-700"
                    }>
                      {member.attendance}%
                    </span>
                  </TableCell>
                  <TableCell>
                    {member.trend === "up" && <TrendingUp className="w-4 h-4 text-green-600" />}
                    {member.trend === "down" && <TrendingDown className="w-4 h-4 text-red-600" />}
                    {member.trend === "stable" && <Minus className="w-4 h-4 text-gray-400" />}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onSelectMember(member.id)}
                      className="border-teal-500 text-teal-700 hover:bg-teal-50"
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View Profile
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredMembers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No members found matching your criteria.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
