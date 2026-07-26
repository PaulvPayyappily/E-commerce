# /Frontend/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Vite's default port
EXPOSE 5173 

# Start Vite and expose it to the Docker network
CMD ["npm", "run", "dev", "--", "--host"]