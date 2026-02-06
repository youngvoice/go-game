import subprocess
import threading
import queue
import time

class GTPWrapper:
    def __init__(self, engine_cmd=['gnugo', '--mode', 'gtp']):
        """
        Starts the Go engine process.
        """
        try:
            self.process = subprocess.Popen(
                engine_cmd,
                stdin=subprocess.PIPE,
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True,
                bufsize=0  # Unbuffered
            )
        except FileNotFoundError:
             raise FileNotFoundError(f"Command not found: {engine_cmd}")

        self.lock = threading.Lock()

    def send_command(self, command):
        """Sends a GTP command to the engine and returns success, response."""
        with self.lock:
            if self.process.poll() is not None:
                raise RuntimeError("Engine process has terminated")

            print(f"GTP >> {command}")
            self.process.stdin.write(f"{command}\n")
            self.process.stdin.flush()

            # Read response
            response_lines = []
            while True:
                line = self.process.stdout.readline()
                if not line:
                    break
                if line == '\n':
                    break
                response_lines.append(line.strip())

            full_response = " ".join(response_lines)
            print(f"GTP << {full_response}")

            if full_response.startswith('='):
                return True, full_response[1:].strip()
            elif full_response.startswith('?'):
                return False, full_response[1:].strip()
            else:
                 # Unexpected output
                return False, full_response

    def play_move(self, color, vertex):
        return self.send_command(f"play {color} {vertex}")

    def gen_move(self, color):
        success, response = self.send_command(f"genmove {color}")
        if success:
            return response
        return None

    def show_board(self):
        success, response = self.send_command("showboard")
        return response

    def set_board_size(self, size):
        return self.send_command(f"boardsize {size}")

    def clear_board(self):
        return self.send_command("clear_board")
        
    def komi(self, value):
        return self.send_command(f"komi {value}")

    def close(self):
        try:
            self.send_command("quit")
        except:
            pass
        if self.process:
            self.process.terminate()
