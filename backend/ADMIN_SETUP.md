# Admin Login Setup

## Default Credentials

The admin login system uses these **default credentials**:

- **Email:** `admin@example.com`
- **Password:** `admin123`
- **Token:** `admin-secret-token`

## Configuration

To change the admin credentials, add these to your `backend/.env` file:

```env
ADMIN_EMAIL=your_admin_email@example.com
ADMIN_PASSWORD=your_secure_password_here
ADMIN_TOKEN=your-secret-token-here
```

## How to Login

1. Navigate to `http://localhost:5173/#admin`
2. Enter email: `admin@example.com` (or your custom email)
3. Enter password: `admin123` (or your custom password)
4. Click "Login"

## Security Notes

⚠️ **Important:** 
- Change the default password in production
- Use a strong, unique password
- Keep your `.env` file secure and never commit it to git

## Testing

You can test the login API directly:

```bash
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"admin123"}'
```

Expected response:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "admin-secret-token",
  "user": {
    "email": "admin@example.com"
  }
}
```

