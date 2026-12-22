# 🔓 Development Authentication Bypass

This development bypass allows you to skip the authentication flow while working on UI/UX.

## Quick Setup

### 1. Enable/Disable Bypass

Edit `constants/state.ts`:

```typescript
export const DEV_CONFIG = {
  BYPASS_AUTH: true, // ✅ Set to true to bypass auth
  // BYPASS_AUTH: false, // ❌ Set to false for real auth testing
  
  MOCK_USER: {
    id: 'dev-user-123',
    email: 'dev@pournmix.com',
    first_name: 'Dev',
    last_name: 'User',
    role: 'customer', // 👤 Change to 'staff' to test staff UI
    selectedBranch: {
      id: 'lapasan-1',
      name: 'Lapasan Branch',
      location: 'Lapasan National Highway',
      address: 'Lapasan National Highway, Cagayan de Oro'
    }
  }
}
```

### 2. Two Ways to Bypass

#### Method 1: Automatic Bypass (Recommended)
- Set `BYPASS_AUTH: true` in `constants/state.ts`
- App will automatically log you in with mock data on startup
- No need to go through login screen

#### Method 2: Manual Bypass Button
- Set `BYPASS_AUTH: false` if you want to test login screen UI
- Green "🔓 DEV: Bypass Auth" button will appear on login screen (development only)
- Click it to instantly log in with mock data

## Configuration Options

### Switch User Roles
```typescript
// Test customer UI
role: 'customer' // Routes to /(tabs)/customer/mealkit

// Test staff UI  
role: 'staff'    // Routes to /(tabs)/staff/orders
```

### Change Branch
```typescript
selectedBranch: {
  id: 'velez',           // Change branch ID
  name: 'Velez Branch',  // Update branch name
  location: 'MOGCHS',    // Update location
  address: 'MOGCHS, Velez Street, Cagayan de Oro'
}
```

### Test Branch Selection Flow
```typescript
selectedBranch: null // Will force user to select-branch screen
```

## What Gets Bypassed

- ✅ Login API calls
- ✅ JWT token validation
- ✅ Token storage/retrieval
- ✅ User data fetching
- ✅ Branch selection (if configured)

## Production Safety

- 🛡️ Only works in development mode (`__DEV__`)
- 🛡️ Bypass code is automatically disabled in production builds
- 🛡️ No impact on production authentication flow

## Usage Scenarios

### UI/UX Development
```typescript
BYPASS_AUTH: true, // Skip auth entirely
role: 'customer',  // Focus on customer screens
```

### API Integration Testing
```typescript
BYPASS_AUTH: false, // Test real login flow
// Use manual bypass button when needed
```

### Multi-role Testing
Switch between roles quickly without re-authenticating:
```typescript
// Test customer flow
role: 'customer'

// Test staff flow  
role: 'staff'
```

## Remember to Disable

Before pushing to production or testing real authentication:

```typescript
export const DEV_CONFIG = {
  BYPASS_AUTH: false, // ❌ Always disable for production
  // ... rest of config
}
```

---

**Note**: This file can be deleted when auth bypass is no longer needed. 