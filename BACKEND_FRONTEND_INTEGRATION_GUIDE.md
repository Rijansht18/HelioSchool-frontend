# Complete Backend & Frontend Integration Guide

## ✅ Backend Implementation Complete

### Models Created

- ✅ Team (`team.model.js`)
- ✅ Events (`event.model.js`)
- ✅ Programs (`program.model.js`)
- ✅ Facilities (`facility.model.js`)
- ✅ FAQs (`faq.model.js`)
- ✅ Testimonials (existing, enhanced)

### Controllers Created

- ✅ Team Controller (`team.controller.js`)
- ✅ Events Controller (`event.controller.js`)
- ✅ Programs Controller (`program.controller.js`)
- ✅ Facilities Controller (`facility.controller.js`)
- ✅ FAQs Controller (`faq.controller.js`)
- ✅ Testimonials Controller (`testimonial.controller.js`)
- ✅ Dashboard Controller (updated with all stats)

### Routes Created

- ✅ `/api/admin/team` - Team CRUD
- ✅ `/api/admin/events` - Events CRUD
- ✅ `/api/admin/programs` - Programs CRUD
- ✅ `/api/admin/facilities` - Facilities CRUD
- ✅ `/api/admin/faqs` - FAQs CRUD
- ✅ `/api/admin/testimonials` - Testimonials management
- ✅ `/api/admin/dashboard/stats` - Dashboard statistics
- ✅ `/api/admin/dashboard/recent-activity` - Recent activity

### Upload Middleware

- ✅ Updated to support multiple directories (team, events, programs, facilities)

## ✅ Zustand Stores Created

All stores are located in `src/admin/stores/`:

- ✅ `api.js` - Base API utility
- ✅ `dashboardStore.js` - Dashboard stats and activity
- ✅ `teamStore.js` - Team management
- ✅ `eventStore.js` - Events management
- ✅ `programStore.js` - Programs management
- ✅ `facilityStore.js` - Facilities management
- ✅ `faqStore.js` - FAQs management
- ✅ `testimonialStore.js` - Testimonials management

## 📝 Frontend Integration Steps

### 1. Update Dashboard Page

Replace `src/admin/pages/Dashboard.jsx`:

```jsx
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useDashboardStore from "../stores/dashboardStore";

export default function Dashboard() {
  const navigate = useNavigate();
  const { stats, recentActivity, loading, fetchStats, fetchRecentActivity } =
    useDashboardStore();

  useEffect(() => {
    fetchStats();
    fetchRecentActivity(5);
  }, [fetchStats, fetchRecentActivity]);

  // Use stats.counts for all stat cards
  // Use recentActivity for recent activity section
  // Remove all mock data imports
}
```

### 2. Update Team Page

Replace `src/admin/pages/Team.jsx`:

```jsx
import { useEffect } from "react";
import useTeamStore from "../stores/teamStore";

export default function Team() {
  const {
    team,
    loading,
    error,
    fetchTeam,
    createTeam,
    updateTeam,
    deleteTeam,
  } = useTeamStore();

  useEffect(() => {
    fetchTeam({ page: 1, limit: 20 });
  }, [fetchTeam]);

  // Replace all mock data with store data
  // Use createTeam, updateTeam, deleteTeam for operations
}
```

### 3. Update Events Page

Replace `src/admin/pages/Events.jsx`:

```jsx
import { useEffect } from "react";
import useEventStore from "../stores/eventStore";

export default function Events() {
  const {
    events,
    loading,
    error,
    fetchEvents,
    createEvent,
    updateEvent,
    deleteEvent,
  } = useEventStore();

  useEffect(() => {
    fetchEvents({ page: 1, limit: 20 });
  }, [fetchEvents]);

  // Replace all mock data with store data
}
```

### 4. Update Programs Page

Create/Update `src/admin/pages/Programs.jsx`:

```jsx
import { useEffect } from "react";
import useProgramStore from "../stores/programStore";

export default function Programs() {
  const {
    programs,
    loading,
    error,
    fetchPrograms,
    createProgram,
    updateProgram,
    deleteProgram,
  } = useProgramStore();

  useEffect(() => {
    fetchPrograms({ page: 1, limit: 20 });
  }, [fetchPrograms]);

  // Implement full CRUD UI
}
```

### 5. Update Facilities Page

Create/Update `src/admin/pages/Facilities.jsx`:

```jsx
import { useEffect } from "react";
import useFacilityStore from "../stores/facilityStore";

export default function Facilities() {
  const {
    facilities,
    loading,
    error,
    fetchFacilities,
    createFacility,
    updateFacility,
    deleteFacility,
  } = useFacilityStore();

  useEffect(() => {
    fetchFacilities({ page: 1, limit: 20 });
  }, [fetchFacilities]);

  // Implement full CRUD UI
}
```

### 6. Update FAQs Page

Create/Update `src/admin/pages/FAQs.jsx`:

```jsx
import { useEffect } from "react";
import useFAQStore from "../stores/faqStore";

export default function FAQs() {
  const { faqs, loading, error, fetchFAQs, createFAQ, updateFAQ, deleteFAQ } =
    useFAQStore();

  useEffect(() => {
    fetchFAQs({ page: 1, limit: 20 });
  }, [fetchFAQs]);

  // Implement full CRUD UI with category and status filtering
}
```

### 7. Update Testimonials Page

Create/Update `src/admin/pages/Testimonials.jsx`:

```jsx
import { useEffect } from "react";
import useTestimonialStore from "../stores/testimonialStore";

export default function Testimonials() {
  const {
    testimonials,
    loading,
    error,
    fetchTestimonials,
    approveTestimonial,
    rejectTestimonial,
    publishTestimonial,
    deleteTestimonial,
  } = useTestimonialStore();

  useEffect(() => {
    fetchTestimonials({ page: 1, limit: 20 });
  }, [fetchTestimonials]);

  // Implement approve/reject/publish workflow
}
```

## 🔧 Key Integration Points

### Image URLs

All image URLs from backend are relative paths like `/uploads/team/filename.jpg`.
In frontend, prepend with backend URL:

```jsx
const imageUrl = item.profileImage
  ? `https://api.denishshrestha01.com.np${item.profileImage}`
  : null;
```

### Form Data Submission

For forms with file uploads:

```jsx
const formData = new FormData();
formData.append("name", name);
formData.append("email", email);
if (imageFile) formData.append("profileImage", imageFile);

await createTeam(formData, imageFile);
```

### Error Handling

All stores have error states:

```jsx
const { error, loading } = useTeamStore();

if (error) {
  // Display error message
}
```

### Loading States

```jsx
if (loading) {
  return <Spinner />;
}
```

## 🚀 Testing Checklist

- [ ] Dashboard loads stats from backend
- [ ] Dashboard recent activity displays correctly
- [ ] Team CRUD operations work
- [ ] Events CRUD operations work
- [ ] Programs CRUD operations work
- [ ] Facilities CRUD operations work
- [ ] FAQs CRUD operations work
- [ ] Testimonials approve/reject/publish work
- [ ] Image uploads work for all entities
- [ ] Pagination works on all list pages
- [ ] Search/filter works on all pages
- [ ] Error handling displays properly
- [ ] Loading states show during API calls

## 📦 File Structure

```
HelioSchool-frontend/src/admin/
├── stores/
│   ├── api.js
│   ├── dashboardStore.js
│   ├── teamStore.js
│   ├── eventStore.js
│   ├── programStore.js
│   ├── facilityStore.js
│   ├── faqStore.js
│   └── testimonialStore.js
└── pages/
    ├── Dashboard.jsx (needs update)
    ├── Team.jsx (needs update)
    ├── Events.jsx (needs update)
    ├── Programs.jsx (needs creation/update)
    ├── Facilities.jsx (needs creation/update)
    ├── FAQs.jsx (needs creation/update)
    └── Testimonials.jsx (needs creation/update)
```

## ⚠️ Important Notes

1. **Remove all mock data imports** from pages
2. **Replace useState with Zustand stores** for data management
3. **Use store loading/error states** instead of local state
4. **Handle image URLs** properly (prepend backend URL)
5. **Use FormData** for file uploads
6. **Implement proper error handling** in all forms
7. **Add loading spinners** during API calls
8. **Update pagination** to use store pagination state

## 🎯 Next Steps

1. Update each page one by one following the patterns above
2. Test each page thoroughly
3. Remove all mock data files
4. Update routing if needed
5. Add proper error boundaries
6. Implement optimistic UI updates where applicable
