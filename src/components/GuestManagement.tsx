import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Plus,
    Search,
    Filter,
    Mail,
    Phone,
    MapPin,
    Calendar,
    Star,
    Edit,
    Trash2,
    UserPlus,
    Clock,
    CheckCircle,
    XCircle,
    AlertCircle
} from "lucide-react";

interface Guest {
    id: string;
    name: string;
    email: string;
    phone?: string;
    bio: string;
    expertise: string[];
    socialLinks: {
        twitter?: string;
        linkedin?: string;
        website?: string;
    };
    availability: {
        timezone: string;
        preferredDays: string[];
        preferredTimes: string[];
        blackoutDates: string[];
    };
    pastEpisodes: {
        id: string;
        title: string;
        date: string;
        rating: number;
    }[];
    status: "active" | "inactive" | "pending";
    notes: string;
    rating: number;
    lastContact: string;
}

const GuestManagement = () => {
    const [guests, setGuests] = useState<Guest[]>([
        {
            id: "1",
            name: "Dr. Sarah Chen",
            email: "sarah.chen@tech.com",
            phone: "+1 (555) 123-4567",
            bio: "AI researcher and tech entrepreneur with 10+ years experience in machine learning and automation.",
            expertise: ["Artificial Intelligence", "Machine Learning", "Tech Innovation"],
            socialLinks: {
                twitter: "@sarahchen_ai",
                linkedin: "linkedin.com/in/sarahchen",
                website: "sarahchen.tech"
            },
            availability: {
                timezone: "PST",
                preferredDays: ["Monday", "Wednesday", "Friday"],
                preferredTimes: ["10:00 AM", "2:00 PM", "4:00 PM"],
                blackoutDates: ["2025-12-25", "2025-12-26"]
            },
            pastEpisodes: [
                { id: "1", title: "AI and the Future of Work", date: "2025-10-15", rating: 5 },
                { id: "2", title: "Machine Learning in Healthcare", date: "2025-09-20", rating: 4 }
            ],
            status: "active",
            notes: "Excellent guest, very engaging and knowledgeable. Great for AI topics.",
            rating: 4.5,
            lastContact: "2025-10-20"
        },
        {
            id: "2",
            name: "Marcus Johnson",
            email: "marcus@startup.io",
            phone: "+1 (555) 987-6543",
            bio: "Serial entrepreneur and startup advisor. Founded 3 successful tech companies.",
            expertise: ["Entrepreneurship", "Startups", "Venture Capital"],
            socialLinks: {
                twitter: "@marcusj_startup",
                linkedin: "linkedin.com/in/marcusjohnson",
                website: "marcusjohnson.io"
            },
            availability: {
                timezone: "EST",
                preferredDays: ["Tuesday", "Thursday"],
                preferredTimes: ["11:00 AM", "3:00 PM"],
                blackoutDates: []
            },
            pastEpisodes: [
                { id: "3", title: "Building Better Workflows", date: "2025-10-22", rating: 5 }
            ],
            status: "active",
            notes: "Great insights on entrepreneurship. Very responsive to scheduling.",
            rating: 5,
            lastContact: "2025-10-22"
        },
        {
            id: "3",
            name: "Emily Rodriguez",
            email: "emily@design.co",
            bio: "UX/UI designer and design thinking advocate. Works with Fortune 500 companies.",
            expertise: ["UX Design", "Design Thinking", "Product Design"],
            socialLinks: {
                twitter: "@emilyrodriguez_design",
                linkedin: "linkedin.com/in/emilyrodriguez",
                website: "emilyrodriguez.design"
            },
            availability: {
                timezone: "CST",
                preferredDays: ["Monday", "Wednesday", "Friday"],
                preferredTimes: ["9:00 AM", "1:00 PM"],
                blackoutDates: ["2025-11-15", "2025-11-16"]
            },
            pastEpisodes: [],
            status: "pending",
            notes: "New potential guest. Reached out for design-focused episode.",
            rating: 0,
            lastContact: "2025-10-25"
        }
    ]);

    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState<string>("all");
    const [filterExpertise, setFilterExpertise] = useState<string>("all");
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingGuest, setEditingGuest] = useState<Guest | null>(null);
    const [activeTab, setActiveTab] = useState("all");

    const expertiseOptions = [
        "Artificial Intelligence", "Machine Learning", "Tech Innovation",
        "Entrepreneurship", "Startups", "Venture Capital", "UX Design",
        "Design Thinking", "Product Design", "Marketing", "Sales"
    ];

    const filteredGuests = guests.filter(guest => {
        const matchesSearch = guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            guest.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            guest.expertise.some(exp => exp.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesStatus = filterStatus === "all" || guest.status === filterStatus;
        const matchesExpertise = filterStatus === "all" || guest.expertise.includes(filterExpertise);

        return matchesSearch && matchesStatus && matchesExpertise;
    });

    const addGuest = (guestData: Partial<Guest>) => {
        const newGuest: Guest = {
            id: Date.now().toString(),
            name: guestData.name || "",
            email: guestData.email || "",
            phone: guestData.phone || "",
            bio: guestData.bio || "",
            expertise: guestData.expertise || [],
            socialLinks: guestData.socialLinks || {},
            availability: guestData.availability || {
                timezone: "PST",
                preferredDays: [],
                preferredTimes: [],
                blackoutDates: []
            },
            pastEpisodes: [],
            status: "pending",
            notes: guestData.notes || "",
            rating: 0,
            lastContact: new Date().toISOString().split('T')[0]
        };

        setGuests(prev => [...prev, newGuest]);
    };

    const updateGuest = (guestId: string, updates: Partial<Guest>) => {
        setGuests(prev => prev.map(guest =>
            guest.id === guestId ? { ...guest, ...updates } : guest
        ));
    };

    const deleteGuest = (guestId: string) => {
        setGuests(prev => prev.filter(guest => guest.id !== guestId));
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "active": return "bg-green-500/20 text-green-500";
            case "inactive": return "bg-gray-500/20 text-gray-500";
            case "pending": return "bg-yellow-500/20 text-yellow-500";
            default: return "bg-muted text-muted-foreground";
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "active": return <CheckCircle className="w-4 h-4" />;
            case "inactive": return <XCircle className="w-4 h-4" />;
            case "pending": return <AlertCircle className="w-4 h-4" />;
            default: return null;
        }
    };

    return (
        <section className="py-8 px-4">
            <div className="container max-w-7xl">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">Guest Management</h2>
                        <p className="text-muted-foreground">Manage your podcast guests and their availability</p>
                    </div>
                    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                        <DialogTrigger asChild>
                            <Button variant="hero" className="gap-2">
                                <UserPlus className="w-4 h-4" />
                                Add Guest
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-2xl">
                            <DialogHeader>
                                <DialogTitle>
                                    {editingGuest ? 'Edit Guest' : 'Add New Guest'}
                                </DialogTitle>
                            </DialogHeader>
                            <GuestForm
                                onSubmit={editingGuest ? (data) => updateGuest(editingGuest.id, data) : addGuest}
                                onClose={() => {
                                    setIsDialogOpen(false);
                                    setEditingGuest(null);
                                }}
                                initialData={editingGuest}
                            />
                        </DialogContent>
                    </Dialog>
                </div>

                {/* Search and Filters */}
                <div className="flex gap-4 mb-6">
                    <div className="flex-1">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                            <Input
                                placeholder="Search guests by name, email, or expertise..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                    </div>
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                        <SelectTrigger className="w-40">
                            <Filter className="w-4 h-4 mr-2" />
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Status</SelectItem>
                            <SelectItem value="active">Active</SelectItem>
                            <SelectItem value="inactive">Inactive</SelectItem>
                            <SelectItem value="pending">Pending</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={filterExpertise} onValueChange={setFilterExpertise}>
                        <SelectTrigger className="w-48">
                            <SelectValue placeholder="Filter by expertise" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Expertise</SelectItem>
                            {expertiseOptions.map(expertise => (
                                <SelectItem key={expertise} value={expertise}>{expertise}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                    <TabsList>
                        <TabsTrigger value="all">All Guests ({guests.length})</TabsTrigger>
                        <TabsTrigger value="active">Active ({guests.filter(g => g.status === 'active').length})</TabsTrigger>
                        <TabsTrigger value="pending">Pending ({guests.filter(g => g.status === 'pending').length})</TabsTrigger>
                        <TabsTrigger value="favorites">Top Rated ({guests.filter(g => g.rating >= 4).length})</TabsTrigger>
                    </TabsList>

                    <TabsContent value={activeTab} className="space-y-6">
                        <div className="grid gap-6">
                            {filteredGuests.map((guest) => (
                                <Card key={guest.id} className="p-6 bg-gradient-card backdrop-blur-sm border-border">
                                    <div className="flex items-start gap-4">
                                        <Avatar className="h-16 w-16">
                                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${guest.name}`} />
                                            <AvatarFallback>{guest.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                                        </Avatar>

                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-2">
                                                <div>
                                                    <h3 className="text-lg font-semibold">{guest.name}</h3>
                                                    <p className="text-sm text-muted-foreground">{guest.email}</p>
                                                    {guest.phone && (
                                                        <p className="text-sm text-muted-foreground">{guest.phone}</p>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Badge className={getStatusColor(guest.status)}>
                                                        {getStatusIcon(guest.status)}
                                                        <span className="ml-1 capitalize">{guest.status}</span>
                                                    </Badge>
                                                    {guest.rating > 0 && (
                                                        <div className="flex items-center gap-1">
                                                            <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                                            <span className="text-sm font-medium">{guest.rating.toFixed(1)}</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            <p className="text-sm text-muted-foreground mb-3">{guest.bio}</p>

                                            <div className="flex flex-wrap gap-2 mb-3">
                                                {guest.expertise.map((exp) => (
                                                    <Badge key={exp} variant="outline" className="text-xs">
                                                        {exp}
                                                    </Badge>
                                                ))}
                                            </div>

                                            <div className="flex items-center gap-6 text-sm text-muted-foreground">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4" />
                                                    <span>Last contact: {new Date(guest.lastContact).toLocaleDateString()}</span>
                                                </div>
                                                <div className="flex items-center gap-1">
                                                    <Clock className="w-4 h-4" />
                                                    <span>{guest.availability.timezone}</span>
                                                </div>
                                                {guest.pastEpisodes.length > 0 && (
                                                    <div className="flex items-center gap-1">
                                                        <span>{guest.pastEpisodes.length} episode{guest.pastEpisodes.length !== 1 ? 's' : ''}</span>
                                                    </div>
                                                )}
                                            </div>

                                            {guest.socialLinks && (
                                                <div className="flex items-center gap-4 mt-3">
                                                    {guest.socialLinks.twitter && (
                                                        <a href={`https://twitter.com/${guest.socialLinks.twitter.replace('@', '')}`}
                                                            target="_blank" rel="noopener noreferrer"
                                                            className="text-sm text-blue-500 hover:underline">
                                                            Twitter
                                                        </a>
                                                    )}
                                                    {guest.socialLinks.linkedin && (
                                                        <a href={`https://${guest.socialLinks.linkedin}`}
                                                            target="_blank" rel="noopener noreferrer"
                                                            className="text-sm text-blue-600 hover:underline">
                                                            LinkedIn
                                                        </a>
                                                    )}
                                                    {guest.socialLinks.website && (
                                                        <a href={`https://${guest.socialLinks.website}`}
                                                            target="_blank" rel="noopener noreferrer"
                                                            className="text-sm text-green-500 hover:underline">
                                                            Website
                                                        </a>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        <div className="flex gap-2">
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => {
                                                    setEditingGuest(guest);
                                                    setIsDialogOpen(true);
                                                }}
                                            >
                                                <Edit className="w-4 h-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => deleteGuest(guest.id)}
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </Button>
                                        </div>
                                    </div>
                                </Card>
                            ))}

                            {filteredGuests.length === 0 && (
                                <Card className="p-12 text-center">
                                    <UserPlus className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold mb-2">No guests found</h3>
                                    <p className="text-muted-foreground mb-4">
                                        {searchTerm || filterStatus !== "all" || filterExpertise !== "all"
                                            ? "Try adjusting your search or filters"
                                            : "Get started by adding your first guest"
                                        }
                                    </p>
                                    <Button variant="hero" onClick={() => setIsDialogOpen(true)}>
                                        <UserPlus className="w-4 h-4 mr-2" />
                                        Add Guest
                                    </Button>
                                </Card>
                            )}
                        </div>
                    </TabsContent>
                </Tabs>
            </div>
        </section>
    );
};

// Guest Form Component
const GuestForm = ({
    onSubmit,
    onClose,
    initialData
}: {
    onSubmit: (data: Partial<Guest>) => void;
    onClose: () => void;
    initialData?: Guest | null;
}) => {
    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        email: initialData?.email || "",
        phone: initialData?.phone || "",
        bio: initialData?.bio || "",
        expertise: initialData?.expertise || [],
        socialLinks: {
            twitter: initialData?.socialLinks?.twitter || "",
            linkedin: initialData?.socialLinks?.linkedin || "",
            website: initialData?.socialLinks?.website || ""
        },
        availability: {
            timezone: initialData?.availability?.timezone || "PST",
            preferredDays: initialData?.availability?.preferredDays || [],
            preferredTimes: initialData?.availability?.preferredTimes || [],
            blackoutDates: initialData?.availability?.blackoutDates || []
        },
        notes: initialData?.notes || "",
        status: initialData?.status || "pending"
    });

    const expertiseOptions = [
        "Artificial Intelligence", "Machine Learning", "Tech Innovation",
        "Entrepreneurship", "Startups", "Venture Capital", "UX Design",
        "Design Thinking", "Product Design", "Marketing", "Sales"
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
        onClose();
    };

    const toggleExpertise = (expertise: string) => {
        setFormData(prev => ({
            ...prev,
            expertise: prev.expertise.includes(expertise)
                ? prev.expertise.filter(exp => exp !== expertise)
                : [...prev.expertise, expertise]
        }));
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        placeholder="Guest's full name"
                        required
                    />
                </div>
                <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        placeholder="guest@example.com"
                        required
                    />
                </div>
            </div>

            <div>
                <Label htmlFor="phone">Phone (Optional)</Label>
                <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    placeholder="+1 (555) 123-4567"
                />
            </div>

            <div>
                <Label htmlFor="bio">Bio</Label>
                <Textarea
                    id="bio"
                    value={formData.bio}
                    onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                    placeholder="Brief bio about the guest"
                    rows={3}
                />
            </div>

            <div>
                <Label>Expertise</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                    {expertiseOptions.map((expertise) => (
                        <Badge
                            key={expertise}
                            variant={formData.expertise.includes(expertise) ? "default" : "outline"}
                            className="cursor-pointer"
                            onClick={() => toggleExpertise(expertise)}
                        >
                            {expertise}
                        </Badge>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div>
                    <Label htmlFor="twitter">Twitter</Label>
                    <Input
                        id="twitter"
                        value={formData.socialLinks.twitter}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            socialLinks: { ...prev.socialLinks, twitter: e.target.value }
                        }))}
                        placeholder="@username"
                    />
                </div>
                <div>
                    <Label htmlFor="linkedin">LinkedIn</Label>
                    <Input
                        id="linkedin"
                        value={formData.socialLinks.linkedin}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            socialLinks: { ...prev.socialLinks, linkedin: e.target.value }
                        }))}
                        placeholder="linkedin.com/in/username"
                    />
                </div>
                <div>
                    <Label htmlFor="website">Website</Label>
                    <Input
                        id="website"
                        value={formData.socialLinks.website}
                        onChange={(e) => setFormData(prev => ({
                            ...prev,
                            socialLinks: { ...prev.socialLinks, website: e.target.value }
                        }))}
                        placeholder="website.com"
                    />
                </div>
            </div>

            <div>
                <Label htmlFor="timezone">Timezone</Label>
                <Select value={formData.availability.timezone} onValueChange={(value) =>
                    setFormData(prev => ({
                        ...prev,
                        availability: { ...prev.availability, timezone: value }
                    }))
                }>
                    <SelectTrigger>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="PST">Pacific (PST)</SelectItem>
                        <SelectItem value="MST">Mountain (MST)</SelectItem>
                        <SelectItem value="CST">Central (CST)</SelectItem>
                        <SelectItem value="EST">Eastern (EST)</SelectItem>
                        <SelectItem value="GMT">Greenwich (GMT)</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Additional notes about the guest"
                    rows={3}
                />
            </div>

            <div className="flex gap-2 pt-4">
                <Button type="button" variant="outline" onClick={onClose} className="flex-1">
                    Cancel
                </Button>
                <Button type="submit" className="flex-1">
                    {initialData ? 'Update Guest' : 'Add Guest'}
                </Button>
            </div>
        </form>
    );
};

export default GuestManagement;
