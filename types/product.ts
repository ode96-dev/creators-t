export interface Product {
    id: number;
    name: string;          // Updated from title
    slug: string;          // New: URL-friendly identifier
    tagline: string;       // New: Short marketing pitch
    description: string;
    websiteUrl: string;    // New: Link to product
    tags: string[];

    // Engagement & Metadata
    voteCount: number;     // Updated from votes
    isFeatured: boolean;
    status: 'pending' | 'approved' | 'rejected'; // Constant-like union

    // User & Time Tracking
    submittedBy: string;   // User email or ID
    createdAt: Date;
    approvedAt: Date | null;
}