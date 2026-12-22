
# Use the lightweight Nginx web server
FROM nginx:alpine

# Copy the portfolio files into Nginx
COPY . /usr/share/nginx/html

# Copy our Nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose the web server port
EXPOSE 10000
