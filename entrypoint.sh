#!/bin/sh
set -e

# Fix permissions on mounted volumes so nextjs user can write to them
mkdir -p /data /app/public/uploads
chown -R nextjs:nodejs /data /app/public/uploads

# Run database migrations as nextjs user
echo "Running database migrations..."
su-exec nextjs node /app/node_modules/prisma/build/index.js migrate deploy

# Start the Next.js server as nextjs user
echo "Starting Next.js server..."
exec su-exec nextjs node /app/server.js
