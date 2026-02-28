# GREEN CITY WASTE MANAGEMENT SYSTEM
## Software Requirements Specification (SRS) Document

---

**Version:** 1.0  
**Date:** February 2026  
**Project Name:** GreenCity Waste Management System  
**Prepared By:** Development Team  
**Document Length:** 12 Pages

---

## TABLE OF CONTENTS

1. [Introduction](#1-introduction)
2. [System Overview](#2-system-overview)
3. [Functional Requirements](#3-functional-requirements)
4. [User Interface Requirements](#4-user-interface-requirements)
5. [Non-Functional Requirements](#5-non-functional-requirements)
6. [System Architecture](#6-system-architecture)
7. [Database Design](#7-database-design)
8. [Use Cases](#8-use-cases)
9. [Security Requirements](#9-security-requirements)
10. [Payment Processing](#10-payment-processing)
11. [Acceptance Criteria](#11-acceptance-criteria)
12. [Appendices](#12-appendices)

---

## 1. INTRODUCTION

### 1.1 Purpose

The purpose of this Software Requirements Specification (SRS) document is to provide a comprehensive description of the GreenCity Waste Management System. This document serves as the primary reference for developers, stakeholders, and quality assurance teams to understand the complete functionality, features, and requirements of the system before implementation begins.

### 1.2 Scope

GreenCity is a web-based waste management platform that connects clients who need waste collection services with registered collectors. The system facilitates the entire lifecycle of waste collection requests - from initial request submission through payment processing. The platform supports three distinct user roles: Clients, Collectors, and Administrators, each with specialized dashboards and functionality.

### 1.3 Definitions, Acronyms, and Abbreviations

| Term | Definition |
|------|------------|
| **Client** | A user who needs waste collection services |
| **Collector** | A registered waste collection service provider |
| **Admin** | System administrator who manages the platform |
| **MTN Mobile Money** | Mobile money payment service (MTN MoMo) |
| **Orange Money** | Mobile money payment service by Orange S.A. |
| **Dashboard** | Role-specific user interface showing relevant data |
| **Transaction** | A complete waste collection request cycle |
| **SRS** | Software Requirements Specification |

### 1.4 References

- Next.js 16 Documentation
- PostgreSQL Database Documentation
- React 19 Component Library
- Tailwind CSS 4 Styling Framework
- MTN Mobile Money API Documentation
- Orange Money API Documentation

---

## 2. SYSTEM OVERVIEW

### 2.1 Background and Problem Statement

Traditional waste management systems in urban areas face numerous challenges including:
- Inefficient coordination between waste producers and collectors
- Lack of transparency in pricing and payment processing
- Limited options for clients to choose service providers based on preferences
- No systematic way to track transaction history and ratings
- Manual payment processing leading to delays and disputes

GreenCity addresses these challenges by providing a digitized, transparent, and efficient platform for waste management services.

### 2.2 Goals and Objectives

The primary goals of GreenCity are:

1. **Streamline Waste Collection**: Create an efficient matching system between clients and collectors
2. **Enable Transparent Pricing**: Allow administrators to set fair prices for services
3. **Facilitate Digital Payments**: Integrate mobile money payment systems (MTN & Orange)
4. **Build Trust Through Ratings**: Implement a rating system for collectors
5. **Provide Role-Based Access**: Offer specialized dashboards for each user type
6. **Ensure Transaction Security**: Secure payment processing with automatic revenue sharing

### 2.3 Product Perspective

GreenCity is a web-based application built using modern technologies:
- **Frontend**: Next.js 16 with React 19
- **Database**: PostgreSQL
- **Styling**: Tailwind CSS 4
- **Package Manager**: Bun
- **Theme Colors**: Green (#22c55e, #16a34a, #15803d) and White (#ffffff)

### 2.4 User Characteristics

| User Type | Description | Technical Proficiency |
|-----------|-------------|------------------------|
| **Client** | Residential or business waste producers | Basic computer skills |
| **Collector** | Waste collection service providers | Moderate technical skills |
| **Admin** | System administrators | Advanced technical skills |

---

## 3. FUNCTIONAL REQUIREMENTS

### 3.1 Authentication and Authorization

#### 3.1.1 User Registration
- Users can register as Client, Collector, or Admin
- Registration requires: Full name, Email, Phone number, Password, Role selection
- Collectors additionally require: Service area, Vehicle information, Business license
- Email verification required for account activation
- Phone number verification via OTP

#### 3.1.2 User Login
- Login with email and password
- Remember me functionality
- Password recovery via email
- Session management with JWT tokens

#### 3.1.3 Role-Based Access Control
| Feature | Client | Collector | Admin |
|---------|--------|-----------|------|
| View Dashboard | ✓ | ✓ | ✓ |
| Create Request | ✓ | - | - |
| Manage Collectors | - | - | ✓ |
| Accept/Reject Jobs | - | ✓ | - |
| Process Payments | ✓ | - | ✓ |
| View All Transactions | Limited | Limited | ✓ |

### 3.2 Client Features

#### 3.2.1 Waste Collection Request
- Create new waste collection request
- Specify waste type (General, Recyclable, Hazardous, Organic)
- Specify waste volume/quantity
- Provide pickup address with location coordinates
- Select preferred date and time
- Add special instructions if needed
- Upload photos of waste (optional)

#### 3.2.2 Collector Selection
- View list of available collectors
- Filter collectors by:
  - Availability (online/offline status)
  - Location proximity (distance from pickup address)
  - Rating (1-5 stars)
  - Price range
- View collector profiles with:
  - Total jobs completed
  - Average rating
  - Service area coverage
  - Response time statistics

#### 3.2.3 Request Status Tracking
- Real-time status updates
- Status options: Pending, Accepted, In Progress, Completed, Cancelled
- Push notifications for status changes
- History of all past requests

#### 3.2.4 Transaction Completion
- Mark transaction as:
  - **Completed**: Waste successfully collected (triggers payment form)
  - **Cancelled**: Request cancelled before collection
  - **Pending**: Awaiting resolution
- Rating and review submission after completion
- One-time selection for completion status (cannot be changed once set)

#### 3.2.5 Payment Processing
- Payment form appears after marking as completed
- Select payment method: MTN Mobile Money or Orange Money
- Enter payment details
- Receive payment confirmation
- Automatic revenue split: 60% Admin, 40% Collector

### 3.3 Collector Features

#### 3.3.1 Request Notifications
- Receive notification when new request matches criteria
- View request details:
  - Client information (anonymous until accepted)
  - Waste type and volume
  - Pickup location
  - Offered price
  - Preferred timing

#### 3.3.2 Request Management
- Accept incoming requests
- Decline requests with reason
- View accepted jobs in queue
- Update job status:
  - En Route
  - Arrived
  - Collecting
  - Completed

#### 3.3.3 Profile Management
- Update availability status (Online/Offline)
- Manage service areas
- Update pricing tiers
- Add service offerings

#### 3.3.4 Earnings Dashboard
- View total earnings
- View pending payments
- Transaction history
- Withdrawal requests (future feature)

### 3.4 Admin Features

#### 3.4.1 Collector Management
- Add new collectors to system
- Delete collectors from system
- Suspend/activate collector accounts
- Verify collector credentials
- Assign service territories

#### 3.4.2 Transaction Oversight
- View all transactions in system
- Filter by: Date, Status, Collector, Client
- Search transactions
- Export transaction reports

#### 3.4.3 Pricing Management
- Set base price for each job
- Adjust prices based on:
  - Waste type
  - Volume/quantity
  - Location/distance
  - Urgency level
- Price tiers configuration

#### 3.4.4 Dashboard Analytics
- Total revenue (60% share)
- Number of active collectors
- Number of registered clients
- Transaction volume trends
- Top performing collectors
- Revenue reports

#### 3.4.5 System Settings
- Manage payment gateway configurations
- Set commission rates
- Configure notification settings
- Manage system announcements

---

## 4. USER INTERFACE REQUIREMENTS

### 4.1 Design System

#### 4.1.1 Color Palette
| Color | Hex Code | Usage |
|-------|----------|-------|
| Primary Green | #22c55e | Buttons, CTAs, highlights |
| Dark Green | #16a34a | Hover states, active elements |
| Forest Green | #15803d | Headers, important text |
| Light Green | #86efac | Backgrounds, badges |
| White | #ffffff | Main background, cards |
| Light Gray | #f3f4f6 | Secondary backgrounds |
| Dark Gray | #374151 | Body text |
| Black | #111827 | Headings |

#### 4.1.2 Typography
- **Headings**: Inter Bold
- **Body**: Inter Regular
- **Monospace**: JetBrains Mono (for codes)

#### 4.1.3 Spacing System
- Base unit: 4px
- Small: 8px (2 units)
- Medium: 16px (4 units)
- Large: 24px (6 units)
- XL: 32px (8 units)

### 4.2 Page Structure

#### 4.2.1 Landing Page
- Hero section with animated waste collection imagery
- Value proposition and benefits
- How it works (3-4 steps with icons)
- Testimonials section
- Call-to-action buttons for registration
- Login access for existing users

#### 4.2.2 Authentication Pages
- Login form with role selection
- Registration form with role-specific fields
- Password recovery flow
- Email/phone verification pages

#### 4.2.3 Client Dashboard
- Welcome header with user info
- Quick actions: Create Request, View History
- Active requests summary card
- Recent transactions list
- Earnings/Spending summary

#### 4.2.4 Collector Dashboard
- Today's schedule overview
- Pending requests notification badge
- Active jobs list
- Earnings summary widget
- Rating and reviews display

#### 4.2.5 Admin Dashboard
- Statistics cards (Revenue, Users, Transactions)
- Charts for analytics
- Recent transactions table
- Quick actions panel
- System health indicator

### 4.3 Animations and Effects
- Page transitions: Fade in (300ms ease-out)
- Button hover: Scale 1.02, shadow increase
- Card hover: Lift effect with shadow
- Loading states: Skeleton screens
- Notifications: Slide in from right
- Success actions: Checkmark animation
- Form submissions: Progress indicators

---

## 5. NON-FUNCTIONAL REQUIREMENTS

### 5.1 Performance Requirements
- Page load time: < 3 seconds
- API response time: < 500ms
- Support for 1000+ concurrent users
- Database queries optimized with indexing

### 5.2 Reliability Requirements
- System uptime: 99.5%
- Automatic error recovery
- Data backup twice daily
- Transaction logging for audit

### 5.3 Scalability Requirements
- Horizontal scaling capability
- Database sharding for large datasets
- CDN for static assets
- Caching layer for frequently accessed data

### 5.4 Usability Requirements
- Mobile-responsive design (320px to 1920px)
- Keyboard navigation support
- Screen reader compatibility (WCAG 2.1 AA)
- Error messages in plain language

### 5.5 Maintainability Requirements
- Modular code structure
- Comprehensive documentation
- Unit test coverage > 70%
- Code review process

---

## 6. SYSTEM ARCHITECTURE

### 6.1 Technology Stack

```
┌─────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                   │
│  Next.js 16 (React 19) + Tailwind CSS 4 + Framer Motion│
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                     API LAYER (REST)                    │
│                   Next.js API Routes                    │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                   BUSINESS LOGIC LAYER                  │
│              Authentication | Validation                │
│              Payment Processing | Notifications         │
└─────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────┐
│                      DATA LAYER                         │
│              PostgreSQL + Prisma ORM                   │
└─────────────────────────────────────────────────────────┘
```

### 6.2 Project Structure

```
greencity/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── (auth)/            # Authentication routes
│   │   ├── (dashboard)/       # Protected dashboard routes
│   │   ├── api/               # API endpoints
│   │   └── page.tsx           # Landing page
│   ├── components/
│   │   ├── ui/                # Reusable UI components
│   │   ├── forms/             # Form components
│   │   ├── layouts/           # Layout components
│   │   └── dashboards/        # Dashboard-specific components
│   ├── lib/
│   │   ├── db.ts              # Database connection
│   │   ├── auth.ts            # Authentication utilities
│   │   └── utils.ts           # Helper functions
│   └── types/                 # TypeScript type definitions
├── prisma/
│   └── schema.prisma           # Database schema
└── public/                     # Static assets
```

---

## 7. DATABASE DESIGN

### 7.1 Entity Relationship Diagram

```
┌──────────────┐       ┌──────────────┐       ┌──────────────┐
│    ADMIN     │       │   CLIENT     │       │  COLLECTOR   │
├──────────────┤       ├──────────────┤       ├──────────────┤
│ id           │       │ id           │       │ id           │
│ email        │       │ email        │       │ email        │
│ password     │       │ phone        │       │ phone        │
│ name         │       │ location     │       │ name         │
│ created_at   │       │ created_at   │       │ service_area │
└──────────────┘       └──────────────┘       │ rating       │
                              │                │ availability │
                              │                │ created_at   │
                              ▼                └──────────────┘
                        ┌──────────────┐              │
                        │   REQUEST    │◄─────────────┘
                        ├──────────────┤
                        │ id           │
                        │ client_id    │
                        │ collector_id │
                        │ waste_type   │
                        │ volume       │
                        │ address      │
                        │ status       │
                        │ price        │
                        │ created_at   │
                        └──────────────┘
                              │
                              ▼
                        ┌──────────────┐
                        │  TRANSACTION │
                        ├──────────────┤
                        │ id           │
                        │ request_id   │
                        │ payment_mtd  │
                        │ amount       │
                        │ admin_share  │
                        │ collector_shr│
                        │ status       │
                        │ completed_at │
                        └──────────────┘
```

### 7.2 Database Tables

#### Users Table
```sql
- id: UUID (Primary Key)
- email: VARCHAR(255) (Unique)
- password: VARCHAR(255)
- role: ENUM('client', 'collector', 'admin')
- name: VARCHAR(255)
- phone: VARCHAR(20)
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### Collectors Table
```sql
- id: UUID (Primary Key)
- user_id: UUID (Foreign Key)
- service_area: VARCHAR(255)
- vehicle_info: TEXT
- rating: DECIMAL(3,2)
- total_jobs: INTEGER
- is_available: BOOLEAN
- license_number: VARCHAR(100)
```

#### Requests Table
```sql
- id: UUID (Primary Key)
- client_id: UUID (Foreign Key)
- collector_id: UUID (Foreign Key, Nullable)
- waste_type: ENUM('general', 'recyclable', 'hazardous', 'organic')
- volume: VARCHAR(50)
- address: TEXT
- latitude: DECIMAL(10,8)
- longitude: DECIMAL(11,8)
- status: ENUM('pending', 'accepted', 'in_progress', 'completed', 'cancelled')
- price: DECIMAL(10,2)
- admin_price: DECIMAL(10,2)
- collector_price: DECIMAL(10,2)
- special_instructions: TEXT
- scheduled_date: DATE
- scheduled_time: TIME
- created_at: TIMESTAMP
- updated_at: TIMESTAMP
```

#### Transactions Table
```sql
- id: UUID (Primary Key)
- request_id: UUID (Foreign Key)
- payment_method: ENUM('mtn', 'orange')
- amount: DECIMAL(10,2)
- admin_share: DECIMAL(10,2)
- collector_share: DECIMAL(10,2)
- status: ENUM('pending', 'completed', 'failed')
- payment_reference: VARCHAR(100)
- completed_at: TIMESTAMP
- created_at: TIMESTAMP
```

#### Reviews Table
```sql
- id: UUID (Primary Key)
- request_id: UUID (Foreign Key)
- client_id: UUID (Foreign Key)
- collector_id: UUID (Foreign Key)
- rating: INTEGER (1-5)
- comment: TEXT
- created_at: TIMESTAMP
```

---

## 8. USE CASES

### 8.1 Client Use Cases

#### UC-001: Create Waste Collection Request
1. Client logs into system
2. Client clicks "New Request" button
3. Client fills request form:
   - Selects waste type
   - Enters volume/quantity
   - Provides address (with map picker)
   - Selects preferred date/time
   - Adds special instructions (optional)
4. System calculates price based on admin settings
5. Client confirms request submission
6. System notifies available collectors

#### UC-002: Select Collector
1. Client views list of available collectors
2. Client filters by location, rating, availability
3. Client views collector profile details
4. Client selects preferred collector
5. System sends request to selected collector

#### UC-003: Complete Transaction and Pay
1. Collector marks job as completed
2. Client receives notification
3. Client marks transaction as "Completed"
4. Payment form appears
5. Client selects payment method (MTN/Orange)
6. Client enters payment details
7. System processes payment
8. System splits: 60% admin, 40% collector
9. Confirmation displayed

### 8.2 Collector Use Cases

#### UC-004: Accept/Reject Request
1. Collector receives notification
2. Collector views request details
3. Collector chooses Accept or Decline
4. If Accept: Status changes to "Accepted"
5. If Decline: Reason recorded, status changes to "Pending" for other collectors

#### UC-005: Update Job Status
1. Collector selects active job
2. Collector updates status (En Route → Arrived → Collecting → Completed)
3. Client receives notifications
4. Final status triggers completion workflow

### 8.3 Admin Use Cases

#### UC-006: Add New Collector
1. Admin navigates to Collector Management
2. Admin clicks "Add Collector"
3. Admin fills collector details form
4. System verifies credentials
5. Collector account created
6. Collector receives welcome notification

#### UC-007: Set Job Pricing
1. Admin configures base prices
2. Admin sets multipliers for:
   - Waste type
   - Volume
   - Distance
3. System automatically calculates prices for new requests

---

## 9. SECURITY REQUIREMENTS

### 9.1 Authentication Security
- Password hashing with bcrypt (cost factor 12)
- JWT tokens with 24-hour expiration
- Refresh tokens with 7-day expiration
- Rate limiting on login attempts (5 attempts per 15 minutes)

### 9.2 Data Security
- All sensitive data encrypted at rest
- HTTPS/TLS for data in transit
- SQL injection prevention via parameterized queries
- XSS protection via input sanitization
- CSRF tokens for all forms

### 9.3 Payment Security
- Payment gateway integration with PCI compliance
- No payment credentials stored in database
- Transaction logging for audit trail
- Fraud detection mechanisms

### 9.4 Privacy Requirements
- Client location data protected
- Collector personal information hidden from clients until accepted
- Data retention policy: 7 years for transactions
- Right to deletion compliant with data protection laws

---

## 10. PAYMENT PROCESSING

### 10.1 Payment Flow

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   CLIENT    │───▶│   SYSTEM    │───▶│  PAYMENT   │───▶│   SPLIT     │
│  Initiates  │    │  Validates  │    │  GATEWAY   │    │  & CREDIT   │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
       │                                    │                   │
       │              ┌─────────────────────┘                   │
       │              ▼                                           ▼
       │       ┌─────────────┐                            ┌─────────────┐
       └──────▶│  SUCCESS/   │                            │  REVENUE    │
               │  FAILURE    │                            │  REPORTS    │
               └─────────────┘                            └─────────────┘
```

### 10.2 Revenue Split Calculation

| Component | Percentage | Example (100 XAF) |
|-----------|------------|-------------------|
| Admin Share | 60% | 60 XAF |
| Collector Share | 40% | 40 XAF |
| Total | 100% | 100 XAF |

### 10.3 Payment Methods

#### MTN Mobile Money
- Integration: MTN MoMo API
- Supported operations: Collection (C2B)
- Currency: XAF (Central African Franc)
- Transaction limits: Per MTN guidelines

#### Orange Money
- Integration: Orange Money API
- Supported operations: Collection (C2B)
- Currency: XAF
- Transaction limits: Per Orange guidelines

---

## 11. ACCEPTANCE CRITERIA

### 11.1 Authentication
- [ ] Users can register with valid email and phone
- [ ] Users can login with correct credentials
- [ ] Invalid login shows appropriate error
- [ ] Password recovery works via email
- [ ] Role-based redirects work correctly

### 11.2 Client Features
- [ ] Client can create waste collection request
- [ ] Client can view and filter available collectors
- [ ] Client can select collector based on criteria
- [ ] Client receives notifications on status changes
- [ ] Client can mark transaction status
- [ ] Payment form appears after completion
- [ ] Payment processes successfully via MTN/Orange

### 11.3 Collector Features
- [ ] Collector receives request notifications
- [ ] Collector can accept/decline requests
- [ ] Collector can update job status
- [ ] Collector can manage availability
- [ ] Collector can view earnings

### 11.4 Admin Features
- [ ] Admin can add new collectors
- [ ] Admin can delete collectors
- [ ] Admin can view all transactions
- [ ] Admin can set pricing
- [ ] Admin dashboard shows analytics

### 11.5 UI/UX
- [ ] All pages use green and white theme
- [ ] Landing page has animations
- [ ] All dashboards are responsive
- [ ] Loading states display properly
- [ ] Error messages are user-friendly

### 11.6 Performance
- [ ] Pages load within 3 seconds
- [ ] API responses under 500ms
- [ ] No console errors on any page
- [ ] All forms validate properly

---

## 12. APPENDICES

### Appendix A: API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | User login |
| GET | /api/requests | Get user requests |
| POST | /api/requests | Create new request |
| PUT | /api/requests/:id | Update request |
| POST | /api/requests/:id/accept | Collector accepts |
| POST | /api/requests/:id/decline | Collector declines |
| POST | /api/payments/process | Process payment |
| GET | /api/collectors | List collectors |
| POST | /api/admin/collectors | Add collector |
| DELETE | /api/admin/collectors/:id | Delete collector |

### Appendix B: Error Codes

| Code | Description |
|------|-------------|
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |
| 1001 | Invalid Credentials |
| 1002 | Collector Not Available |
| 1003 | Payment Failed |
| 1004 | Request Not Found |

### Appendix C: Glossary

- **C2B (Customer to Business)**: Payment from customer to business
- **OTP (One Time Password)**: Single-use verification code
- **JWT (JSON Web Token)**: Secure token for authentication
- **API (Application Programming Interface)**: System communication method
- **SRS (Software Requirements Specification)**: This document

---

**END OF DOCUMENT**

*This SRS document is confidential and intended for project stakeholders only.*
