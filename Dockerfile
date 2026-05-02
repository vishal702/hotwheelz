# Use the official lightweight nginx image
FROM nginx:alpine

# Set working directory inside the container
WORKDIR /usr/share/nginx/html

# Copy all project files (HTML, CSS, JS) into nginx default directory
COPY . .

# Expose port 80 for web traffic
EXPOSE 80

# Start nginx automatically when the container runs
CMD ["nginx", "-g", "daemon off;"]
