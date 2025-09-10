# Sử dụng Python base image
FROM python:3.11-slim

# Copy file server vào container
WORKDIR /app
COPY tcp_server.py .

# Chạy file khi container khởi động
CMD ["python", "tcp_server.py"]
