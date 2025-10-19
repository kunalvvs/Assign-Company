# Deployment & Production Guide

## Production Build

### Create Optimized Build
```bash
npm run build
```

This creates a `build/` folder with optimized, minified files ready for production.

## Deployment Options

### Option 1: Vercel (Recommended)
1. Sign up at https://vercel.com
2. Connect your GitHub repository
3. Vercel automatically builds and deploys on push
4. Visit your live site (automatic URL provided)

```bash
# Or install Vercel CLI
npm install -g vercel
vercel
```

### Option 2: Netlify
1. Sign up at https://netlify.com
2. Connect your GitHub repository
3. Set build command: `npm run build`
4. Set publish directory: `build/`
5. Deploy automatically

```bash
# Or install Netlify CLI
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

### Option 3: GitHub Pages
1. Add to `package.json`:
```json
"homepage": "https://yourusername.github.io/company-directory"
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Add scripts to `package.json`:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d build"
```

4. Deploy:
```bash
npm run deploy
```

### Option 4: Docker Containerization

Create `Dockerfile`:
```dockerfile
# Build stage
FROM node:16-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:16-alpine
RUN npm install -g serve
WORKDIR /app
COPY --from=build /app/build ./build
EXPOSE 3000
CMD ["serve", "-s", "build"]
```

Build and run:
```bash
docker build -t company-directory .
docker run -p 3000:3000 company-directory
```

### Option 5: Traditional Hosting (AWS, DigitalOcean, etc.)

1. Build the app:
```bash
npm run build
```

2. Upload `build/` folder to your hosting

3. Configure web server (nginx/Apache) to serve the build folder

Sample nginx config:
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    location / {
        root /var/www/company-directory/build;
        try_files $uri $uri/ /index.html;
    }
}
```

## Environment Variables

### Development
```
REACT_APP_API_URL=http://localhost:3000
```

### Production
```
REACT_APP_API_URL=https://yourdomain.com
```

Access in code:
```javascript
const apiUrl = process.env.REACT_APP_API_URL;
```

## Performance Optimization

### Pre-build Checklist
- [ ] No console.log statements
- [ ] Remove unused dependencies
- [ ] Optimize images
- [ ] Enable code splitting
- [ ] Use lazy loading

### Build Optimization
```bash
# Analyze bundle size
npm install -g source-map-explorer
npm run build
source-map-explorer 'build/static/js/*.js'
```

### Production Optimization
```javascript
// Use React.lazy for code splitting
const CompanyList = React.lazy(() => import('./components/CompanyList'));

// Wrap with Suspense
<Suspense fallback={<div>Loading...</div>}>
  <CompanyList />
</Suspense>
```

## Security Checklist

- [ ] No API keys in code (use environment variables)
- [ ] HTTPS enabled
- [ ] CORS properly configured
- [ ] Input sanitization
- [ ] Content Security Policy headers set
- [ ] Dependencies up to date (npm audit)

## Monitoring & Logging

### Error Tracking
```bash
npm install --save @sentry/react
```

Configure in App.js:
```javascript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: "production",
});
```

### Analytics
```bash
npm install --save react-ga
```

### Health Monitoring
- Set up uptime monitoring
- Monitor error rates
- Track performance metrics
- Monitor bundle size

## Post-Deployment

### Testing
- [ ] Test all features in production
- [ ] Verify all links work
- [ ] Check responsive design
- [ ] Test on multiple browsers
- [ ] Monitor performance metrics

### Maintenance
- Keep dependencies updated
- Monitor error logs
- Review analytics
- Plan feature updates
- Maintain documentation

## Scaling Strategies

### Caching
- Enable browser caching
- Use CDN for static assets
- Implement service workers

### Database Optimization
- Add database indexing
- Cache API responses
- Implement pagination (already done!)

### Load Balancing
- Use multiple servers
- Implement load balancer
- Database replication

## CI/CD Pipeline

### GitHub Actions Example
```yaml
name: Build and Deploy

on: [push]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm install
      - run: npm run build
      - uses: actions/upload-artifact@v2
        with:
          name: build
          path: build/
```

## Troubleshooting Deployment

### Build fails
```bash
# Clear cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Port already in use
```bash
# Find process on port 3000
lsof -i :3000
# Kill process
kill -9 <PID>
```

### CORS errors
- Check backend CORS headers
- Verify API endpoint
- Check environment variables

### Whitespace/404 errors
- Ensure homepage is set in package.json
- Check server redirect configuration
- Verify build folder structure

## Backup & Recovery

- [ ] Daily backups of code
- [ ] Version control (Git)
- [ ] Database backups
- [ ] Configuration backups
- [ ] Recovery plan in place

## Performance Targets

- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- Time to Interactive: < 3.8s

## Budget Recommendations

For 15 companies dataset:
- **Hosting:** $0-5/month (Vercel free tier works)
- **CDN:** $0-10/month (optional)
- **Database:** $0-25/month (if upgrading from JSON)
- **Monitoring:** $0-50/month (optional)

## Success Metrics

- [ ] App loads in < 2 seconds
- [ ] No console errors
- [ ] All features work correctly
- [ ] Mobile responsive
- [ ] Search/filter performant
- [ ] 99.5% uptime
- [ ] < 0.5% error rate

---

## Support & Resources

- React Docs: https://react.dev
- Material-UI Docs: https://mui.com
- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com

Ready for production! 🚀
