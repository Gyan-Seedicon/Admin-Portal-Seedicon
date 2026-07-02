
import { User, UserRole, UserStatus, LiveDeal, Connection, ConnectionType, Article, ArticleStatus, EventUser, UserHostedEvent, UserRegisteredEvent } from './types';
import { DeckWaleUser, AccountStatus, Project, UserFeedback, Partner, PartnershipStatus, PartnershipRequest, PartnershipRequestStatus } from './types';

export const USERS_DATA: User[] = [
  {
    id: 1, name: 'Tug Chunk', initials: 'TC', role: [UserRole.Investor], contact: false, email: 'tug@example.com', regDate: '2025-09-08', location: 'China', profileCompletion: 50, status: UserStatus.Pending, credits: 0, activity: 0, salesPerson: 'Sales Person A'
  },
  {
    id: 2, name: 'Gyan Sharma', initials: 'GS', role: [UserRole.Entrepreneur], contact: false, email: 'gyan@example.com', regDate: '2025-08-12', location: 'India', profileCompletion: 50, status: UserStatus.Pending, credits: 0, activity: 0, salesPerson: 'Sales Person B'
  },
  {
    id: 3, name: 'Watch Mania', initials: 'WM', role: [UserRole.Entrepreneur], contact: false, email: 'watch@example.com', regDate: '2025-08-12', location: 'India', profileCompletion: 50, status: UserStatus.Pending, credits: 0, activity: 0, salesPerson: 'Sales Person A'
  },
  {
    id: 4, name: 'tap dap', initials: 'TD', role: [UserRole.NotSelected], contact: false, email: 'tap@example.com', regDate: '2025-06-27', location: '---', profileCompletion: 0, status: UserStatus.Pending, credits: 0, activity: 0, salesPerson: 'Unassigned'
  },
  {
    id: 5, name: 'Karson Wayne', initials: 'KW', role: [UserRole.Investor], contact: true, email: 'karson@example.com', regDate: '2025-06-18', location: 'United States', profileCompletion: 58, status: UserStatus.Approved, credits: 0, activity: 0, salesPerson: 'Sales Person C'
  },
  {
    id: 6, name: 'P Avinash_FWC', initials: 'PA', role: [UserRole.Investor], contact: false, email: 'avinash@example.com', regDate: '2025-06-03', location: '---', profileCompletion: 25, status: UserStatus.Approved, credits: 0, activity: 2, salesPerson: 'Sales Person B'
  },
  {
    id: 7, name: 'P Avinash', initials: 'PA', role: [UserRole.Investor], contact: false, email: 'p.avinash@example.com', regDate: '2025-06-03', location: '---', profileCompletion: 25, status: UserStatus.Pending, credits: 0, activity: 1, salesPerson: 'Sales Person A'
  },
  {
    id: 8, name: 'Raj Singh', initials: 'RS', role: [UserRole.Entrepreneur], contact: false, email: 'raj@example.com', regDate: '2025-06-02', location: 'India', profileCompletion: 50, status: UserStatus.Approved, credits: 0, activity: 5, salesPerson: 'Sales Person C'
  },
  {
    id: 9, name: 'Kaitlinaa Munoz', initials: 'KM', role: [UserRole.Entrepreneur], contact: false, email: 'kaitlinaa@example.com', regDate: '2025-05-23', location: 'Andorra', profileCompletion: 0, status: UserStatus.Pending, credits: 0, activity: 0, salesPerson: 'Unassigned'
  },
  {
    id: 10, name: 'Founder Founder', initials: 'FF', role: [UserRole.NotSelected], contact: false, email: 'founder@example.com', regDate: '2025-05-23', location: '---', profileCompletion: 0, status: UserStatus.Pending, credits: 0, activity: 0, salesPerson: 'Unassigned'
  },
  {
    id: 11, name: 'User 42', initials: 'U4', role: [UserRole.Investor], contact: false, email: 'user42@example.com', regDate: '2025-05-20', location: 'American Samoa', profileCompletion: 71, status: UserStatus.Rejected, credits: 0, activity: 0, salesPerson: 'Sales Person A'
  },
  {
    id: 12, name: 'Rama Singh', initials: 'RS', role: [UserRole.Entrepreneur], contact: false, email: 'rama@example.com', regDate: '2025-05-09', location: '---', profileCompletion: 9, status: UserStatus.Pending, credits: 0, activity: 0, salesPerson: 'Sales Person B'
  },
  {
    id: 13, name: 'Gukesh Gupta', initials: 'GG', role: [UserRole.Investor], contact: false, email: 'gukesh@example.com', regDate: '2025-05-07', location: 'Albania', profileCompletion: 50, status: UserStatus.Approved, credits: 0, activity: 0, salesPerson: 'Sales Person C'
  },
  {
    id: 14, name: 'User 39', initials: 'U3', role: [UserRole.Investor], contact: false, email: 'user39@example.com', regDate: '2025-05-07', location: '---', profileCompletion: 17, status: UserStatus.Approved, credits: 0, activity: 0, salesPerson: 'Sales Person A'
  },
  {
    id: 15, name: 'User 38', initials: 'U3', role: [UserRole.Investor], contact: false, email: 'user38@example.com', regDate: '2025-05-07', location: '---', profileCompletion: 50, status: UserStatus.Approved, credits: 0, activity: 0, salesPerson: 'Sales Person B'
  },
  {
    id: 16, name: 'Subash Das', initials: 'SD', role: [UserRole.Investor], contact: false, email: 'subash@example.com', regDate: '2025-05-07', location: 'India', profileCompletion: 17, status: UserStatus.Approved, credits: 0, activity: 0, salesPerson: 'Sales Person C'
  },
  {
    id: 17, name: 'Manthan Maitre', initials: 'MM', role: [UserRole.Investor], contact: false, email: 'manthan@example.com', regDate: '2025-05-07', location: 'India', profileCompletion: 50, status: UserStatus.Approved, credits: 0, activity: 0, salesPerson: 'Sales Person A'
  },
  {
    id: 18, name: 'Suraj Patel', initials: 'SP', role: [UserRole.Investor], contact: false, email: 'suraj@example.com', regDate: '2025-05-07', location: '---', profileCompletion: 17, status: UserStatus.Approved, credits: 0, activity: 0, salesPerson: 'Sales Person B'
  },
  {
    id: 19, name: 'Dhruv Ranjan', initials: 'DR', role: [UserRole.Investor], contact: false, email: 'dhruv@example.com', regDate: '2025-05-07', location: 'India', profileCompletion: 50, status: UserStatus.Approved, credits: 0, activity: 0, salesPerson: 'Sales Person C'
  },
  {
    id: 20, name: 'User 36', initials: 'U3', role: [UserRole.Investor], contact: false, email: 'user36@example.com', regDate: '2025-05-06', location: 'Afghanistan', profileCompletion: 71, status: UserStatus.Approved, credits: 0, activity: 0, salesPerson: 'Sales Person A'
  },
  {
    id: 21, name: 'User 35', initials: 'U3', role: [UserRole.Investor], contact: false, email: 'user35@example.com', regDate: '2025-05-06', location: 'Aland Islands', profileCompletion: 71, status: UserStatus.Approved, credits: 0, activity: 0, salesPerson: 'Sales Person B'
  },
  {
    id: 22, name: 'Alex Versatility', initials: 'AV', role: [UserRole.Entrepreneur, UserRole.Investor, UserRole.Mentor], contact: true, email: 'alex@example.com', regDate: '2025-04-15', location: 'Canada', profileCompletion: 95, status: UserStatus.Approved, credits: 50, activity: 10, salesPerson: 'Sales Person A'
  },
  {
    id: 23, name: 'Jordan Duo', initials: 'JD', role: [UserRole.Investor, UserRole.Mentor], contact: true, email: 'jordan@example.com', regDate: '2025-04-10', location: 'Australia', profileCompletion: 80, status: UserStatus.Approved, credits: 20, activity: 5, salesPerson: 'Sales Person B'
  },
  {
    id: 24, name: 'Casey Catalyst', initials: 'CC', role: [UserRole.Entrepreneur, UserRole.Investor], contact: true, email: 'casey@example.com', regDate: '2025-03-20', location: 'Germany', profileCompletion: 85, status: UserStatus.Approved, credits: 30, activity: 8, salesPerson: 'Sales Person C'
  },
  {
    id: 25, name: 'Morgan Bridge', initials: 'MB', role: [UserRole.Entrepreneur, UserRole.Mentor], contact: false, email: 'morgan@example.com', regDate: '2025-03-15', location: 'United Kingdom', profileCompletion: 75, status: UserStatus.Approved, credits: 15, activity: 4, salesPerson: 'Sales Person A'
  },
  {
    id: 26, name: 'Sam Guide', initials: 'SG', role: [UserRole.Mentor], contact: true, email: 'sam@example.com', regDate: '2025-03-01', location: 'USA', profileCompletion: 90, status: UserStatus.Approved, credits: 5, activity: 12, salesPerson: 'Sales Person B'
  },
];


export const DECKWALE_USERS_DATA: DeckWaleUser[] = [
    { id: 1, fullName: 'Aarav Patel', initials: 'AP', email: 'aarav.p@example.com', registrationDateTime: '2025-09-10T10:30:00Z', totalProjects: 5, decksGenerated: 3, creditsUsed: 150, accountStatus: AccountStatus.Paid, sessionDuration: '2h 45m', sharingLinkCreated: true },
    { id: 2, fullName: 'Saanvi Sharma', initials: 'SS', email: 'saanvi.s@example.com', registrationDateTime: '2025-09-09T14:00:00Z', totalProjects: 2, decksGenerated: 1, creditsUsed: 50, accountStatus: AccountStatus.Free, sessionDuration: '0h 55m', sharingLinkCreated: false },
    { id: 3, fullName: 'Vivaan Singh', initials: 'VS', email: 'vivaan.s@example.com', registrationDateTime: '2025-09-09T11:20:00Z', totalProjects: 10, decksGenerated: 8, creditsUsed: 400, accountStatus: AccountStatus.Paid, sessionDuration: '5h 10m', sharingLinkCreated: true },
    { id: 4, fullName: 'Anaya Gupta', initials: 'AG', email: 'anaya.g@example.com', registrationDateTime: '2025-09-08T09:05:00Z', totalProjects: 1, decksGenerated: 0, creditsUsed: 0, accountStatus: AccountStatus.Free, sessionDuration: '0h 15m', sharingLinkCreated: false },
    { id: 5, fullName: 'Reyansh Kumar', initials: 'RK', email: 'reyansh.k@example.com', registrationDateTime: '2025-09-07T18:00:00Z', totalProjects: 7, decksGenerated: 5, creditsUsed: 250, accountStatus: AccountStatus.Paid, sessionDuration: '3h 20m', sharingLinkCreated: true },
    { id: 6, fullName: 'Myra Reddy', initials: 'MR', email: 'myra.r@example.com', registrationDateTime: '2025-09-07T16:30:00Z', totalProjects: 3, decksGenerated: 2, creditsUsed: 100, accountStatus: AccountStatus.Free, sessionDuration: '1h 30m', sharingLinkCreated: true },
    { id: 7, fullName: 'Advik Verma', initials: 'AV', email: 'advik.v@example.com', registrationDateTime: '2025-09-06T12:10:00Z', totalProjects: 15, decksGenerated: 12, creditsUsed: 600, accountStatus: AccountStatus.Paid, sessionDuration: '8h 5m', sharingLinkCreated: true },
    { id: 8, fullName: 'Kiara Choudhary', initials: 'KC', email: 'kiara.c@example.com', registrationDateTime: '2025-09-05T20:00:00Z', totalProjects: 4, decksGenerated: 2, creditsUsed: 100, accountStatus: AccountStatus.Free, sessionDuration: '1h 15m', sharingLinkCreated: false },
    { id: 9, fullName: 'Arjun Desai', initials: 'AD', email: 'arjun.d@example.com', registrationDateTime: '2025-09-04T13:45:00Z', totalProjects: 8, decksGenerated: 6, creditsUsed: 300, accountStatus: AccountStatus.Paid, sessionDuration: '4h 30m', sharingLinkCreated: true },
    { id: 10, fullName: 'Diya Mehta', initials: 'DM', email: 'diya.m@example.com', registrationDateTime: '2025-09-03T11:00:00Z', totalProjects: 1, decksGenerated: 1, creditsUsed: 50, accountStatus: AccountStatus.Free, sessionDuration: '0h 40m', sharingLinkCreated: true },
    { id: 11, fullName: 'Ishaan Iyer', initials: 'II', email: 'ishaan.i@example.com', registrationDateTime: '2025-09-02T15:00:00Z', totalProjects: 6, decksGenerated: 4, creditsUsed: 200, accountStatus: AccountStatus.Paid, sessionDuration: '2h 55m', sharingLinkCreated: false },
    { id: 12, fullName: 'Pari Nair', initials: 'PN', email: 'pari.n@example.com', registrationDateTime: '2025-09-01T10:00:00Z', totalProjects: 2, decksGenerated: 1, creditsUsed: 50, accountStatus: AccountStatus.Free, sessionDuration: '1h 5m', sharingLinkCreated: true },
];

export const AARAV_PATEL_PROJECTS: Project[] = [
    {
        id: 101,
        name: 'Fintech Revolution',
        industry: 'Fintech',
        companyStage: 'Pre-Seed',
        presentationType: 'Fundraising Deck',
        existingDeckFileName: 'Fintech_Revolution_Existing_Deck.pdf',
        supportDocuments: [
            { type: 'Financial', fileName: 'Financial_Projections_Q3.pdf' },
            { type: 'Market Research', fileName: 'Market_Analysis_Report.pdf' },
        ],
        visuals: {
            logoUrl: 'https://placehold.co/100x100/7c3aed/ffffff?text=FR',
            primaryColor: '#7C3AED',
            secondaryColor: '#C4B5FD',
            slideCount: 15,
            theme: 'Dark',
            productImageUrls: [
                'https://images.unsplash.com/photo-1554224155-1696413565d3?q=80&w=300&h=200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1620714223084-86c9df242d20?q=80&w=300&h=200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?q=80&w=300&h=200&auto=format&fit=crop',
            ],
        },
        companyWebsite: 'https://fintech-revolution.example.com',
        generatedDeckUrl: 'https://deckwale.example.com/deck/fr-gen-101',
        creditsUsed: 50,
    },
    {
        id: 102,
        name: 'HealthBridge AI',
        industry: 'Healthcare',
        companyStage: 'Seed',
        presentationType: 'Sales Deck',
        existingDeckFileName: 'HealthBridge_AI_Sales_Pitch.pdf',
        supportDocuments: [
            { type: 'Case Study', fileName: 'Client_Success_Story.pdf' },
        ],
        visuals: {
            logoUrl: 'https://placehold.co/100x100/10b981/ffffff?text=HB',
            primaryColor: '#10B981',
            secondaryColor: '#A7F3D0',
            slideCount: 20,
            theme: 'Light',
            productImageUrls: [
                'https://images.unsplash.com/photo-1581091224004-9347854a724d?q=80&w=300&h=200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=300&h=200&auto=format&fit=crop',
            ],
        },
        companyWebsite: 'https://healthbridge-ai.example.com',
        generatedDeckUrl: 'https://deckwale.example.com/deck/hb-gen-102',
        creditsUsed: 75,
    },
    {
        id: 103,
        name: 'EcoSustain Solutions',
        industry: 'Green Tech',
        companyStage: 'Pre-Seed',
        presentationType: 'Internal Presentation',
        existingDeckFileName: 'EcoSustain_Internal_Review.pdf',
        supportDocuments: [],
        visuals: {
            logoUrl: 'https://placehold.co/100x100/f59e0b/ffffff?text=ES',
            primaryColor: '#F59E0B',
            secondaryColor: '#FDE68A',
            slideCount: 10,
            theme: 'Light',
            productImageUrls: [],
        },
        companyWebsite: 'https://ecosustain.example.com',
        generatedDeckUrl: 'https://deckwale.example.com/deck/es-gen-103',
        creditsUsed: 25,
    },
];

export const AARAV_PATEL_FEEDBACK: UserFeedback = {
    userId: 1,
    userName: 'Aarav Patel',
    userInitials: 'AP',
    feeling: 'Good',
    reason: "The platform is very intuitive and helps generate decks quickly.",
    accomplishedGoal: 'Yes',
    improvementSuggestion: "It would be great to have more control over the font choices in the generated presentations. Otherwise, it's a fantastic tool!",
};

export const SAANVI_SHARMA_PROJECTS: Project[] = [
    {
        id: 201,
        name: 'LearnSphere',
        industry: 'EdTech',
        companyStage: 'Seed',
        presentationType: 'Fundraising Deck',
        existingDeckFileName: 'LearnSphere_Pitch_v2.pdf',
        supportDocuments: [
            { type: 'Traction', fileName: 'User_Growth_Metrics.pdf' },
        ],
        visuals: {
            logoUrl: 'https://placehold.co/100x100/3b82f6/ffffff?text=LS',
            primaryColor: '#3B82F6',
            secondaryColor: '#BFDBFE',
            slideCount: 18,
            theme: 'Light',
            productImageUrls: [
                'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=300&h=200&auto=format&fit=crop',
                'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=300&h=200&auto=format&fit=crop',
            ],
        },
        companyWebsite: 'https://learnsphere.example.com',
        generatedDeckUrl: 'https://deckwale.example.com/deck/ls-gen-201',
        creditsUsed: 50,
        generatedDeckSlides: [
            'https://placehold.co/1280x720/3b82f6/ffffff?text=LearnSphere+Slide+1',
            'https://placehold.co/1280x720/3b82f6/ffffff?text=LearnSphere+Slide+2',
            'https://placehold.co/1280x720/3b82f6/ffffff?text=Our+Mission',
            'https://placehold.co/1280x720/3b82f6/ffffff?text=Market+Size',
            'https://placehold.co/1280x720/3b82f6/ffffff?text=Thank+You',
        ],
    },
    {
        id: 202,
        name: 'RetailNext Analytics',
        industry: 'Retail Tech',
        companyStage: 'Pre-Seed',
        presentationType: 'Sales Deck',
        existingDeckFileName: 'RetailNext_Sales_Deck.pdf',
        supportDocuments: [],
        visuals: {
            logoUrl: 'https://placehold.co/100x100/ec4899/ffffff?text=RN',
            primaryColor: '#EC4899',
            secondaryColor: '#FBCFE8',
            slideCount: 12,
            theme: 'Dark',
            productImageUrls: [
                'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?q=80&w=300&h=200&auto=format&fit=crop',
            ],
        },
        companyWebsite: 'https://retailnext.example.com',
        generatedDeckUrl: 'https://deckwale.example.com/deck/rn-gen-202',
        creditsUsed: 0, // Assuming this was a free trial deck
        generatedDeckSlides: [
            'https://placehold.co/1280x720/ec4899/ffffff?text=RetailNext+Analytics+Slide+1',
            'https://placehold.co/1280x720/ec4899/ffffff?text=The+Problem',
            'https://placehold.co/1280x720/ec4899/ffffff?text=Our+Solution',
        ],
    }
];

export const SAANVI_SHARMA_FEEDBACK: UserFeedback = {
    userId: 2,
    userName: 'Saanvi Sharma',
    userInitials: 'SS',
    feeling: 'Neutral',
    reason: "The process was a bit confusing at first, but I got the hang of it.",
    accomplishedGoal: 'Partially',
    improvementSuggestion: "A guided tutorial or a checklist for first-time users would be really helpful. Also, more template options would be nice.",
};

export const ALL_DECKWALE_FEEDBACK: UserFeedback[] = [
    AARAV_PATEL_FEEDBACK,
    SAANVI_SHARMA_FEEDBACK,
    {
        userId: 3,
        userName: 'Vivaan Singh',
        userInitials: 'VS',
        feeling: 'Good',
        reason: "Generated a great-looking deck in minutes. Saved me a lot of time.",
        accomplishedGoal: 'Yes',
        improvementSuggestion: "More stock image integrations would be a plus.",
    },
    {
        userId: 8,
        userName: 'Kiara Choudhary',
        userInitials: 'KC',
        feeling: 'Bad',
        reason: "The final output didn't quite match the preview, and some text was formatted incorrectly.",
        accomplishedGoal: 'No',
        improvementSuggestion: "Please improve the rendering engine. The preview should be 100% accurate to the final downloaded deck.",
    }
];


export const LIVE_DEALS_DATA: LiveDeal[] = [
    { id: 1, companyName: 'QuantumLeap AI', companyLogo: 'https://placehold.co/40x40/7c3aed/ffffff?text=QL', accessedOn: '2025-09-15T10:00:00Z', about: 'Developing next-gen AI for predictive analytics in the supply chain industry.', location: 'San Francisco, USA', foundedYear: 2023, industry: 'AI/ML', stage: 'Seed', fundingAsk: '₹2 Cr @ 12% Equity', ndaUrl: '#', pitchDeckUrl: '#' },
    { id: 2, companyName: 'BioSynth Therapeutics', companyLogo: 'https://placehold.co/40x40/10b981/ffffff?text=BT', accessedOn: '2025-09-14T14:30:00Z', about: 'Revolutionizing drug discovery with synthetic biology and machine learning platforms.', location: 'Boston, USA', foundedYear: 2022, industry: 'Biotech', stage: 'Seed', fundingAsk: '₹3.5 Cr for 5 years', ndaUrl: '#', pitchDeckUrl: '#' },
    { id: 3, companyName: 'EcoVolt Energy', companyLogo: 'https://placehold.co/40x40/f59e0b/ffffff?text=EV', accessedOn: '2025-09-12T09:00:00Z', about: 'Creating decentralized solar energy grids for rural communities with IoT management.', location: 'Bangalore, India', foundedYear: 2021, industry: 'CleanTech', stage: 'Pre-Seed', fundingAsk: '₹1.6 Cr @ 10%', ndaUrl: '#', pitchDeckUrl: '#' },
    { id: 4, companyName: 'CyberSecure', companyLogo: 'https://placehold.co/40x40/3b82f6/ffffff?text=CS', accessedOn: '2025-09-11T11:45:00Z', about: 'AI-driven cybersecurity threat detection for enterprise networks.', location: 'Tel Aviv, Israel', foundedYear: 2022, industry: 'Cybersecurity', stage: 'Series A', fundingAsk: '₹10 Cr @ 8%', ndaUrl: '#', pitchDeckUrl: '#' },
    { id: 5, companyName: 'AgriGrow Solutions', companyLogo: 'https://placehold.co/40x40/84cc16/ffffff?text=AG', accessedOn: '2025-09-10T16:20:00Z', about: 'Precision agriculture platform using drones and AI for crop monitoring.', location: 'Pune, India', foundedYear: 2021, industry: 'AgriTech', stage: 'Seed', fundingAsk: '₹2.5 Cr for 3 years', ndaUrl: '#', pitchDeckUrl: '#' },
];

export const CONNECTIONS_DATA: Connection[] = [
    { id: 1, name: 'Priya Sharma', initials: 'PS', connectedOn: '2025-08-20', type: ConnectionType.Founder, location: 'Mumbai, India', stage: 'Growth', industries: ['Fintech', 'E-commerce'] },
    { id: 2, name: 'David Chen', initials: 'DC', connectedOn: '2025-08-15', type: ConnectionType.Investor, location: 'Singapore', interestedStage: ['Seed', 'Series A'], interestedIndustries: ['SaaS', 'AI/ML', 'Logistics'] },
    { id: 3, name: 'Dr. Elena Rodriguez', initials: 'ER', connectedOn: '2025-07-30', type: ConnectionType.Mentor, location: 'London, UK', industries: ['Biotech', 'Healthcare'], experience: 15 },
    { id: 4, name: 'Rohan Mehta', initials: 'RM', connectedOn: '2025-07-25', type: ConnectionType.Founder, location: 'Delhi, India', stage: 'MVP', industries: ['EdTech'] },
    { id: 5, name: 'Sophie Dubois', initials: 'SD', connectedOn: '2025-07-10', type: ConnectionType.Investor, location: 'Paris, France', interestedStage: ['Pre-Seed'], interestedIndustries: ['FashionTech', 'Sustainability'] },
    { id: 6, name: 'Kenji Tanaka', initials: 'KT', connectedOn: '2025-06-22', type: ConnectionType.Mentor, location: 'Tokyo, Japan', industries: ['Gaming', 'Hardware'], experience: 20 },
    { id: 7, name: 'Aditi Rao', initials: 'AR', connectedOn: '2025-06-05', type: ConnectionType.Founder, location: 'Hyderabad, India', stage: 'Idea', industries: ['SaaS'] },
];

export const ARTICLES_DATA: Article[] = [
    {
        id: 1,
        title: 'Why a Good Data Room is a Founder\'s Best Friend',
        authorName: 'Rajesh Kumar',
        authorAvatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop',
        imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e2775d2?q=80&w=800&auto=format&fit=crop',
        excerpt: 'In the complex dance of fundraising, a well-organized and insightful data room...',
        date: '2025-05-10T12:00:00Z',
        status: ArticleStatus.Published,
    },
    {
        id: 2,
        title: 'Navigating the Seed Stage: A Guide for First-Time Entrepreneurs',
        authorName: 'Rajesh Kumar',
        authorAvatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop',
        imageUrl: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=800&auto=format&fit=crop',
        excerpt: 'The seed stage is a critical juncture for any startup. It\'s where an idea begins to take shape...',
        date: '2025-08-22T09:00:00Z',
        status: ArticleStatus.Pending,
    },
    {
        id: 3,
        title: 'The Art of the Pivot: When and How to Change Your Startup\'s Direction',
        authorName: 'Rajesh Kumar',
        authorAvatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop',
        imageUrl: 'https://images.unsplash.com/photo-1497032628192-86f99079de7c?q=80&w=800&auto=format&fit=crop',
        excerpt: 'Pivoting is not a sign of failure; it\'s a strategic move towards success. Knowing when to pivot is key...',
        date: '2025-04-15T15:30:00Z',
        status: ArticleStatus.Published,
    },
     {
        id: 4,
        title: 'Scaling Your Team: Hiring the First 10 Employees',
        authorName: 'Rajesh Kumar',
        authorAvatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop',
        imageUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=800&auto=format&fit=crop',
        excerpt: 'Your first ten hires will define your company culture and trajectory. Here\'s how to get it right.',
        date: '2025-09-01T11:00:00Z',
        status: ArticleStatus.Pending,
    },
];

export const PARTNERS_DATA: Partner[] = [
    { id: 1, company: 'TechNova Solutions', logoUrl: 'https://placehold.co/40x40/7c3aed/ffffff?text=TN', status: PartnershipStatus.Approved, pendingEvents: 3, partnershipDuration: '2 Years' },
    { id: 2, company: 'CloudScale Systems', logoUrl: 'https://placehold.co/40x40/3b82f6/ffffff?text=CS', status: PartnershipStatus.Approved, pendingEvents: 0, partnershipDuration: '1 Year' },
    { id: 3, company: 'FutureBase', logoUrl: 'https://placehold.co/40x40/f59e0b/ffffff?text=FB', status: PartnershipStatus.Suspended, pendingEvents: 0, partnershipDuration: '6 Months' },
    { id: 4, company: 'Innovate Hub', logoUrl: 'https://placehold.co/40x40/10b981/ffffff?text=IH', status: PartnershipStatus.Pending, pendingEvents: 1, partnershipDuration: '---' },
    { id: 5, company: 'Vertex Ventures', logoUrl: 'https://placehold.co/40x40/ec4899/ffffff?text=VV', status: PartnershipStatus.Approved, pendingEvents: 2, partnershipDuration: '3 Years' },
];

export const PARTNERSHIP_REQUESTS_DATA: PartnershipRequest[] = [
    { 
        id: 1, 
        requesterName: 'P Avinash_FWC',
        companyName: 'Seedicon', 
        website: 'https://innovateinc.example.com', 
        benefits: ['Free Cloud Credits', 'Mentor Support', 'Discounted APIs'], 
        phone: '+919980261582', 
        email: 'avinash.p@fwc.co.in', 
        status: PartnershipRequestStatus.Pending, 
        submittedOn: '2025-09-12T10:00:00Z',
        gitexLocation: 'SINGAPORE'
    },
    { 
        id: 2, 
        requesterName: 'Growth Team',
        companyName: 'GrowthHacker', 
        website: 'https://growthhacker.example.com', 
        benefits: ['SEO Audit', 'Content Strategy'], 
        phone: '+91 98765-43210', 
        email: 'hello@growthhacker.com', 
        status: PartnershipRequestStatus.Potential, 
        submittedOn: '2025-09-11T14:30:00Z',
        gitexLocation: 'DUBAI'
    },
    { 
        id: 3, 
        requesterName: 'Security Lead',
        companyName: 'SecureStack', 
        website: 'https://securestack.example.com', 
        benefits: ['Security Audits', 'Compliance Tooling'], 
        phone: '+44 20 7946 0958', 
        email: 'info@securestack.io', 
        status: PartnershipRequestStatus.Accepted, 
        submittedOn: '2025-09-10T09:15:00Z',
        gitexLocation: 'LONDON'
    },
    { 
        id: 4, 
        requesterName: 'Dev Manager',
        companyName: 'DevFlow', 
        website: 'https://devflow.example.com', 
        benefits: ['CI/CD Pipeline Support'], 
        phone: '+1 555-0199', 
        email: 'biz@devflow.com', 
        status: PartnershipRequestStatus.Rejected, 
        submittedOn: '2025-09-08T16:45:00Z',
        gitexLocation: 'BERLIN'
    },
];

export const ALEX_RIVERA_HOSTED_EVENTS: UserHostedEvent[] = [
    {
        id: 'EVE-1001',
        name: 'Technova',
        eventType: 'Offline',
        dateTime: '12th April 2026, 9:00 AM',
        location: 'Bengaluru',
        price: '₹600',
        totalAttendees: 100,
        totalRevenue: 60000,
        seediconEarnings: 6000,
        createdOn: '10th April 2026'
    },
    {
        id: 'EVE-1002',
        name: 'Startup Pitch 2026',
        eventType: 'Offline',
        dateTime: '15th May 2026, 10:00 AM',
        location: 'Mumbai',
        price: 'Free',
        totalAttendees: 250,
        totalRevenue: 0,
        seediconEarnings: 0,
        createdOn: '01st May 2026'
    },
    {
        id: 'EVE-1003',
        name: 'Future of AI',
        eventType: 'Online',
        dateTime: '20th June 2026, 2:00 PM',
        location: '',
        price: '₹1500',
        totalAttendees: 50,
        totalRevenue: 75000,
        seediconEarnings: 7500,
        createdOn: '15th May 2026'
    },
    ...Array.from({ length: 9 }).map((_, i) => ({
        id: `EVE-${1004 + i}`,
        name: `Tech Innovators Meetup ${i + 1}`,
        eventType: i % 2 === 0 ? 'Online' as const : 'Offline' as const,
        dateTime: `${10 + (i % 20)}th July 2026, ${10 + (i % 5)}:00 AM`,
        location: i % 2 === 0 ? '' : 'New Delhi',
        price: i % 3 === 0 ? 'Free' : `₹${500 + i * 100}`,
        totalAttendees: 50 + i * 10,
        totalRevenue: i % 3 === 0 ? 0 : (500 + i * 100) * (50 + i * 10),
        seediconEarnings: i % 3 === 0 ? 0 : ((500 + i * 100) * (50 + i * 10)) * 0.1,
        createdOn: `01st July 2026`
    }))
];

export const ALEX_RIVERA_REGISTERED_EVENTS: UserRegisteredEvent[] = [
    {
        id: 'EVE-1001',
        name: 'Technova',
        eventType: 'Offline',
        dateTime: '12th April 2026, 9:00 AM',
        location: 'Bengaluru',
        noOfTickets: 2,
        totalAmount: 1200,
        bookedOn: '10th April 2026'
    },
    {
        id: 'EVE-1004',
        name: 'React Summit',
        eventType: 'Online',
        dateTime: '05th May 2026, 3:00 PM',
        location: '',
        noOfTickets: 1,
        totalAmount: 500,
        bookedOn: '01st May 2026'
    },
    ...Array.from({ length: 43 }).map((_, i) => ({
        id: `EVE-${2000 + i}`,
        name: `Startup Networking Event ${i + 1}`,
        eventType: i % 2 === 0 ? 'Offline' as const : 'Online' as const,
        dateTime: `${1 + (i % 28)}th August 2026, ${9 + (i % 8)}:00 AM`,
        location: i % 2 === 0 ? 'Bengaluru' : '',
        noOfTickets: 1 + (i % 4),
        totalAmount: i % 3 === 0 ? 0 : (1 + (i % 4)) * (300 + i * 50),
        bookedOn: `${1 + (i % 28)}th July 2026`
    }))
];

export const EVENT_USERS_DATA: EventUser[] = [
    {
        id: 1,
        name: 'Alex Rivera',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026024d',
        email: 'alex.rivera@example.com',
        phone: '+1 (555) 123-4567',
        linkedin: 'linkedin.com/in/alexrivera',
        joinedOn: '2023-01-15T08:30:00Z',
        eventsHosted: 12,
        eventsAttended: 45,
        revenue: 125000,
    },
    {
        id: 2,
        name: 'Sarah Chen',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
        email: 'sarah.chen@example.com',
        phone: '+44 20 7946 0958',
        linkedin: 'linkedin.com/in/sarahchen',
        joinedOn: '2024-03-22T14:15:00Z',
        eventsHosted: 5,
        eventsAttended: 18,
        revenue: 45000,
    },
    {
        id: 3,
        name: 'Marcus Johnson',
        avatar: 'https://i.pravatar.cc/150?u=a048581f4e29026701d',
        email: 'marcus.j@example.com',
        phone: '+1 (415) 987-6543',
        linkedin: 'linkedin.com/in/marcusj',
        joinedOn: '2022-11-05T09:45:00Z',
        eventsHosted: 24,
        eventsAttended: 82,
        revenue: 340000,
    },
    {
        id: 4,
        name: 'Elena Rodriguez',
        avatar: 'https://i.pravatar.cc/150?u=a04258114e29026702d',
        email: 'elena.r@example.com',
        phone: '+34 600 123 456',
        linkedin: 'linkedin.com/in/elenarodriguez',
        joinedOn: '2025-01-10T11:20:00Z',
        eventsHosted: 2,
        eventsAttended: 8,
        revenue: 12000,
    },
    {
        id: 5,
        name: 'David Kim',
        avatar: 'https://i.pravatar.cc/150?u=a04258114e29026708c',
        email: 'david.kim@example.com',
        phone: '+82 10-1234-5678',
        linkedin: 'linkedin.com/in/davidkim',
        joinedOn: '2023-08-30T16:00:00Z',
        eventsHosted: 8,
        eventsAttended: 32,
        revenue: 89000,
    }
];
