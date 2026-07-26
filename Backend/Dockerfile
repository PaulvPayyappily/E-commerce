# /Backend/Dockerfile
FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of your backend code
COPY . .

# Expose the port your Express app runs on
EXPOSE 5000

# Command to start the server (adjust if your start script is different)
CMD ["node", "index.js"]