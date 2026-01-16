# Auth0 Setup Guide for FitCheck

## Overview
Auth0 has been integrated into your FitCheck application for secure authentication. This guide walks through the setup process.

## What Was Implemented

### 1. **Auth0 Configuration**
- `client/config/auth0-config.ts` - Auth0 configuration file with environment variables

### 2. **Auth0 Provider**
- Added `Auth0Provider` to wrap the entire application in `client/App.tsx`
- Ensures Auth0 context is available throughout the app

### 3. **Authentication Pages**
- **Login Page** (`client/pages/Login.tsx`):
  - Uses `useAuth0()` hook for authentication
  - Redirects to `/closet` after successful login
  - Auto-redirects if already authenticated

- **Signup Page** (`client/pages/Signup.tsx`):
  - Uses Auth0 signup flow with `screen_hint: "signup"`
  - Streamlined UX with Auth0 form
  - Auto-redirects authenticated users to `/closet`

### 4. **Callback Route**
- `client/pages/Callback.tsx` - Handles Auth0 redirects after authentication
- Shows loading state during redirect processing

### 5. **Protected Routes**
- `client/components/ProtectedRoute.tsx` - Wrapper component for protected pages
- Automatically redirects unauthenticated users to `/login`
- Protected routes: `/closet`, `/outfits`, `/outfits/:id`

### 6. **Auth0 Hook**
- `client/hooks/use-auth0.ts` - Custom hook for easy Auth0 access

## Setup Instructions

### Step 1: Create Auth0 Tenant
1. Go to [Auth0.com](https://auth0.com)
2. Sign up for a free account
3. Create a new tenant

### Step 2: Create an Application
1. In Auth0 Dashboard, navigate to **Applications** → **Applications**
2. Click **Create Application**
3. Choose **Single Page Application** as application type
4. Name it "FitCheck"
5. Choose React as technology
6. Accept settings

### Step 3: Configure Application Settings
1. Go to **Settings** tab
2. Under **Application URIs**, set:
   - **Allowed Callback URLs**: `http://localhost:5173/callback,http://localhost:8080/callback`
   - **Allowed Logout URLs**: `http://localhost:5173,http://localhost:8080`
   - **Allowed Web Origins**: `http://localhost:5173,http://localhost:8080`

### Step 4: Get Your Credentials
From the **Settings** tab, note:
- **Domain** (e.g., `your-domain.auth0.com`)
- **Client ID** (e.g., `abc123def456...`)

### Step 5: Environment Variables
1. Create a `.env` file in the root directory (copy from `.env.example`):
```env
VITE_AUTH0_DOMAIN=your-domain.auth0.com
VITE_AUTH0_CLIENT_ID=your-client-id
VITE_AUTH0_REDIRECT_URI=http://localhost:5173/callback
```

2. Replace with your actual Auth0 credentials

### Step 6: Start the Application
```bash
pnpm dev
```

## Usage

### Get Current User
```typescript
import { useAuth0 } from "@auth0/auth0-react";

function MyComponent() {
  const { user, isAuthenticated } = useAuth0();
  
  if (isAuthenticated) {
    console.log(user.email);
  }
}
```

### Login/Logout
```typescript
import { useAuth0 } from "@auth0/auth0-react";

function AuthButtons() {
  const { loginWithRedirect, logout, isAuthenticated } = useAuth0();
  
  if (isAuthenticated) {
    return <button onClick={() => logout()}>Logout</button>;
  }
  
  return <button onClick={() => loginWithRedirect()}>Login</button>;
}
```

### Protect Routes
```typescript
import ProtectedRoute from "@/components/ProtectedRoute";
import MyPage from "@/pages/MyPage";

<Route 
  path="/my-page" 
  element={
    <ProtectedRoute>
      <MyPage />
    </ProtectedRoute>
  } 
/>
```

## Common Tasks

### Add Logout Button
Add this to your MainLayout or Header component:

```typescript
import { useAuth0 } from "@auth0/auth0-react";
import { Button } from "@/components/ui/button";

export function LogoutButton() {
  const { logout, isAuthenticated } = useAuth0();
  
  if (!isAuthenticated) return null;
  
  return (
    <Button 
      onClick={() => logout({ returnTo: window.location.origin })}
      variant="ghost"
    >
      Logout
    </Button>
  );
}
```

### Store User Metadata
To store custom user data (profile, preferences, etc.):

1. In Auth0 Dashboard, go to **Rules**
2. Create a rule to add user metadata on first login
3. Use the Management API to update user metadata

### Add Social Login
In Auth0 Dashboard:
1. Go to **Connections** → **Social**
2. Enable Google, GitHub, etc.
3. Add your app credentials for each provider
4. Auth0 will automatically show these options on the login page

## File Structure
```
client/
├── config/
│   └── auth0-config.ts          # Auth0 configuration
├── components/
│   └── ProtectedRoute.tsx        # Protected route wrapper
├── hooks/
│   └── use-auth0.ts             # Auth0 hook
├── pages/
│   ├── Login.tsx                # Auth0-powered login
│   ├── Signup.tsx               # Auth0-powered signup
│   └── Callback.tsx             # Auth0 callback handler
```

## Troubleshooting

### "Invalid audience" error
- Check that `domain` matches exactly in your `.env` file

### Redirect loop
- Verify `VITE_AUTH0_REDIRECT_URI` matches your Auth0 allowed callback URLs
- Check that `/callback` route exists

### User not persisting
- Auth0 stores the session in localStorage
- Clear browser cache if testing logout behavior

### Testing
Use these demo credentials (optional - set up in Auth0 Dashboard):
- Create test users in Auth0 Dashboard under **User Management** → **Users**

## Production Deployment

### Update Redirect URIs
1. In Auth0 Dashboard, update **Allowed Callback URLs** to include your production URL:
   ```
   https://yourdomain.com/callback
   ```

2. Update environment variables for production:
   ```env
   VITE_AUTH0_DOMAIN=your-domain.auth0.com
   VITE_AUTH0_CLIENT_ID=your-production-client-id
   VITE_AUTH0_REDIRECT_URI=https://yourdomain.com/callback
   ```

## Learn More
- [Auth0 React SDK Documentation](https://auth0.com/docs/libraries/auth0-react)
- [Auth0 Dashboard](https://manage.auth0.com)
- [React Router Documentation](https://reactrouter.com)

## Support
For Auth0 issues: [Auth0 Support](https://support.auth0.com)
For FitCheck-specific questions: Check your project documentation
