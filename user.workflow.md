# CampSync 🌲✨

### Modern Summer Camp Registration & Management System

![CampSync Banner](https://via.placeholder.com/1200x400/00b894/ffffff?text=CampSync+-+Adventure+Awaits)  
_Register → Pay → Attend → Share the Joy_

---

## User Journey – Step by Step (Beautiful Flow)

```mermaid
flowchart TD
    A((fa:fa-user-plus Register / Login))
    --> B(fa:fa-search Browse Camps)
    --> C[View Camp Details]
    --> D{fa:fa-hand-pointer Click "Join Camp"}

    D --> E[Modal: Fill Personal Info<br/>Age • Phone • Gender • Emergency Contact]
    E --> F[Registration Saved!<br/>Participant Count +1]

    F --> G[Dashboard → My Registered Camps]
    G --> H[Status: <span style="color:#e67e22;font-weight:bold">Unpaid • Pending</span><br/><button>Pay Now</button>]

    H --> I[Pay with Stripe<br/>Test Card: 4242 4242 4242 4242]
    I --> J[Payment Success!<br/>SweetAlert: "Payment successful! TxID: pi_xxx"]
    J --> K[Status → <span style="color:#27ae60;font-weight:bold">Paid</span><br/>Pay → Paid (disabled)<br/>Feedback Button Appears]

    K --> L[Leave Feedback: ★★★★★ + Comment]
    L --> M[Feedback Published on Home Page 🏕️]

    M --> N[Organizer Reviews → Status: <span style="color:#3498db;font-weight:bold">Confirmed</span>]

    N --> O[Access Full Dashboard<br/>• Payment History<br/>• Analytics & Charts 📊]

    H -.-> P[Before Payment → Cancel Registration ✅]
    K -.-> Q[After Payment → Cancel Disabled ❌]

    style A fill:#3498db,color:#fff
    style D fill:#9b59b6,color:#fff
    style I fill:#e74c3c,color:#fff
    style J fill:#2ecc71,color:#fff
    style N fill:#f39c12,color:#fff
    style O fill:#1abc9c,color:#fff
```
