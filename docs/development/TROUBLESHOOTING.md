# Troubleshooting

## Common Issues

### Profile Extraction Fails

**Error**: "Profile extraction is unavailable because the AI service quota has been exceeded."

**Cause**: Gemini API free tier quota exhausted (429 errors).

**Solution**:
1. Wait for daily quota reset (typically resets daily)
2. Or enable billing at https://console.cloud.google.com/apis/credentials
3. Or switch to a different AI provider

### Job Search Returns Zero Results

**Error**: "We searched 9 job boards but couldn't find any matching..."

**Possible causes**:
1. **No matching jobs**: Try a different job title or location
2. **All sources failed**: Check server console for `[api/agent/find] Source errors:`
3. **Rate limited**: Some job APIs have rate limits (especially free tiers)
4. **Missing profile**: Search will work but has no profile context for scoring

**Solutions**:
- Try broader search terms
- Check `.env.local` has `JOBDATALAKE_API_KEY` if you want that source
- Complete your profile first for better results

### AI Scoring Failing

The system has a built-in fallback — keyword-based scoring kicks in when AI is unavailable. You'll see this in the console:

```
[api/agent/find] AI scoring failed after 3 retries, using fallback scoring
```

This is intentional. The search will still work with slightly less accurate scores.

### Storage Download Fails

**Error**: "No resume found. Please upload your resume first."

**Possible causes**:
1. Resume not uploaded yet
2. Storage RLS policy blocking access
3. InsForge storage bucket not created

**Solutions**:
- Upload resume first from the Profile page
- Check that the `resumes` bucket exists: `npx @insforge/cli storage buckets list`
- Verify RLS policies are applied (run migrations)

### Theme Not Working

**Cause**: next-themes configuration issue or hydration mismatch.

**Solutions**:
- Clear browser cache and reload
- Check that `suppressHydrationWarning` is on the `<html>` tag (it is in `layout.tsx`)
- Ensure `ThemeProvider` wraps the entire app (it does in `providers.tsx`)

### Notifications Not Appearing

**Cause**: Notification polling interval (30s) or stale data.

**Solutions**:
- Notifications poll every 30 seconds — wait for refresh
- Check that notifications are being created (look for PATCH calls to `/api/notifications`)
- Clear stale notifications by dismissing them with the X button

## Debug Logs

The app uses a consistent logging pattern:

| Prefix | Level | Location |
|--------|-------|----------|
| `[actions/profile]` | console.error | Profile Server Actions |
| `[api/agent/find]` | console.error | Job search API |
| `[api/notifications]` | console.warn | Notification API (degraded) |
| `[api/jobs]` | console.error | Job listing API |
| `[agent/research]` | console.error | Company research agent |
| `[api/resume/download]` | console.error | Resume download API |
| `[auth/logout]` | console.error | Logout handler |
| `[instrumentation-client]` | console.error | Client initialization |

Enable verbose InsForge SDK logging by adding `debug: true` to the client config.

## Checking API Status

```bash
# Test Gemini API directly
curl -X POST "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $GEMINI_API_KEY" \
  -d '{"model":"gemini-2.5-flash","messages":[{"role":"user","content":"hi"}],"max_tokens":10}'

# Check if InsForge is running
curl https://8mx7urwj.us-east.insforge.app/api/health
```
