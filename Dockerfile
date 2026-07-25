# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install all dependencies including devDependencies
RUN npm install

# Copy the rest of the source code
COPY . .

# Stage 2: Production
FROM node:20-alpine

WORKDIR /app

# Set environment to production
ENV NODE_ENV=production

# Copy package files from builder
COPY --from=builder /app/package*.json ./

# Install only production dependencies
RUN npm install --only=production

# Copy only the necessary source files from builder
# We copy the src folder and other required files, excluding tests and docs
COPY --from=builder /app/src ./src

# Expose the application port
EXPOSE 8080

# Start the application
CMD ["npm", "start"]
