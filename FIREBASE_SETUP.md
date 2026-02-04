# Firebase Console Setup Guide

This guide will help you enable **Firestore Database** and **Firebase Storage** in the Firebase Console.

---

## Prerequisites
- Firebase project already created (project: `gor-player-6c368`)
- Admin access to the Firebase Console

---

## Step 1: Enable Firestore Database

1. **Go to Firebase Console**
   - Visit: https://console.firebase.google.com/
   - Select your project: **gor-player-6c368**

2. **Navigate to Firestore Database**
   - In the left sidebar, click **Build** → **Firestore Database**

3. **Create Database**
   - Click **Create database** button
   - Choose a location (select closest to your users, e.g., `asia-south1` for India)
   - Click **Next**

4. **Set Security Rules (Start in Test Mode)**
   - Select **Start in test mode** (allows read/write for 30 days - good for development)
   - Click **Create**
   
   > ⚠️ **Important**: Before going to production, update security rules to restrict access.

5. **Verify**
   - You should see an empty Firestore database
   - A `movies` collection will be auto-created when you add your first movie

---

## Step 2: Enable Firebase Storage

1. **Navigate to Storage**
   - In the left sidebar, click **Build** → **Storage**

2. **Get Started**
   - Click **Get started** button

3. **Set Security Rules (Start in Test Mode)**
   - Select **Start in test mode** (allows read/write for 30 days)
   - Click **Next**

4. **Set Storage Location**
   - Choose the same location as Firestore (e.g., `asia-south1`)
   - Click **Done**

5. **Verify**
   - You should see an empty storage bucket
   - The bucket URL should match: `gor-player-6c368.firebasestorage.app`

---

## Step 3: Install Firebase SDK

Run this command in your project directory:

```bash
npm install firebase
```

---

## Step 4: Test the Integration

After setup, you can test by:

1. **Creating a test movie** (using the service functions)
2. **Uploading a video file** to Storage
3. **Checking Firebase Console** to see the data

Example test (create a file like `src/app/test-firebase/page.tsx`):

```typescript
'use client';

import { addMovie } from '@/services/movieService';
import { uploadVideo } from '@/services/storageService';

export default function TestPage() {
  const handleTest = async () => {
    // Upload a video first
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'video/*';
    
    fileInput.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const videoUrl = await uploadVideo(file);
        
        // Add movie to Firestore
        const movieId = await addMovie({
          title: 'Test Movie',
          description: 'This is a test',
          genre: ['Action'],
          duration: 120,
          year: 2024,
          thumbnailUrl: 'https://via.placeholder.com/300x450',
          videoUrl,
        });
        
        alert(`Movie added with ID: ${movieId}`);
      }
    };
    
    fileInput.click();
  };
  
  return (
    <div className="p-8">
      <button onClick={handleTest} className="bg-blue-500 text-white px-4 py-2 rounded">
        Test Upload
      </button>
    </div>
  );
}
```

---

## Production Security Rules

Before going live, update your security rules:

### Firestore Rules
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /movies/{movieId} {
      // Allow anyone to read
      allow read: if true;
      // Only authenticated users can write
      allow write: if request.auth != null;
    }
  }
}
```

### Storage Rules
```javascript
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /videos/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /thumbnails/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

---

## Summary

✅ Firestore Database enabled  
✅ Firebase Storage enabled  
✅ Security rules set to test mode  
✅ Firebase SDK installed  

You're ready to upload movies! 🎬
