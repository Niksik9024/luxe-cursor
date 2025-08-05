# Deployment Guide for Vercel

This guide will help you deploy your Next.js application to Vercel.

## Prerequisites

1. **Vercel Account**: Sign up at [vercel.com](https://vercel.com)
2. **GitHub/GitLab/Bitbucket**: Your code should be in a Git repository
3. **Firebase Project**: Ensure your Firebase project is set up

## Step 1: Prepare Your Repository

1. Make sure all your changes are committed to your Git repository
2. Ensure your `package.json` has the correct build scripts
3. Verify your `next.config.ts` is optimized for Vercel

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard

1. Go to [vercel.com/dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your Git repository
4. Vercel will automatically detect it's a Next.js project
5. Configure your environment variables (see Step 3)
6. Click "Deploy"

### Option B: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Login to Vercel:
   ```bash
   vercel login
   ```

3. Deploy:
   ```bash
   vercel
   ```

## Step 3: Environment Variables

Set up the following environment variables in your Vercel project settings:

### Required Environment Variables

```bash
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Firebase Admin SDK (for server-side operations)
FIREBASE_ADMIN_PROJECT_ID=your_project_id
FIREBASE_ADMIN_PRIVATE_KEY=your_private_key
FIREBASE_ADMIN_CLIENT_EMAIL=your_client_email

# Google AI (Genkit)
GOOGLE_AI_API_KEY=your_google_ai_api_key

# Application Configuration
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
NODE_ENV=production
```

### How to Set Environment Variables in Vercel

1. Go to your project dashboard in Vercel
2. Navigate to "Settings" → "Environment Variables"
3. Add each variable with the appropriate environment (Production, Preview, Development)

## Step 4: Firebase Configuration

1. **Firebase Console**: Go to your Firebase project console
2. **Authentication**: Enable the authentication methods you need
3. **Firestore/Database**: Set up your database rules
4. **Storage**: Configure storage rules if using Firebase Storage
5. **Hosting**: You can disable Firebase Hosting since you're using Vercel

## Step 5: Custom Domain (Optional)

1. In your Vercel project dashboard, go to "Settings" → "Domains"
2. Add your custom domain
3. Configure DNS settings as instructed by Vercel

## Step 6: Monitoring and Analytics

1. **Vercel Analytics**: Enable in project settings
2. **Error Monitoring**: Consider adding Sentry or similar service
3. **Performance Monitoring**: Use Vercel's built-in performance insights

## Troubleshooting

### Common Issues

1. **Build Failures**:
   - Check the build logs in Vercel dashboard
   - Ensure all dependencies are in `package.json`
   - Verify TypeScript compilation

2. **Environment Variables**:
   - Make sure all required variables are set
   - Check for typos in variable names
   - Ensure variables are set for the correct environment

3. **Firebase Issues**:
   - Verify Firebase configuration
   - Check Firebase project permissions
   - Ensure API keys are correct

### Useful Commands

```bash
# Test build locally
npm run build

# Run type checking
npm run typecheck

# Lint code
npm run lint

# Deploy to preview
vercel --prod
```

## Post-Deployment

1. **Test Your Application**: Verify all features work correctly
2. **Performance**: Check Core Web Vitals in Vercel dashboard
3. **SEO**: Ensure meta tags and structured data are working
4. **Analytics**: Set up Google Analytics or similar if needed

## Continuous Deployment

Vercel automatically deploys when you push to your main branch. For other branches, it creates preview deployments.

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Firebase Documentation](https://firebase.google.com/docs) 