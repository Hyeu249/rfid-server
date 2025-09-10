import socket

HOST = "0.0.0.0"
PORT = 8888

s = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
s.bind((HOST, PORT))
s.listen()

print(f"Đang lắng nghe tại {HOST}:{PORT}...")

while True:
    conn, addr = s.accept()
    print("Đã kết nối từ", addr)
    try:
        while True:
            data = conn.recv(1024)
            if not data:
                break
            print("Dữ liệu nhận:", data.decode(errors='ignore'))
    except Exception as e:
        print("Lỗi:", e)
    finally:
        conn.close()
