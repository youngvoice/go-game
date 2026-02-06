from ai.gtp_wrapper import GTPWrapper

class GameManager:
    def __init__(self, size=19):
        # Initialize with gnugo
        try:
            # Using absolute path for gnugo as /usr/games is not in PATH
            self.engine = GTPWrapper(['/usr/games/gnugo', '--mode', 'gtp'])
            self.engine.set_board_size(size)
            self.engine.clear_board()
        except FileNotFoundError:
            print("Warning: gnugo not found. Game functionality will be limited.")
            self.engine = None
        self.size = size

    def play_move(self, color, vertex):
        if self.engine:
            return self.engine.play_move(color, vertex)
        return False, "No Engine"

    def gen_move(self, color):
        if self.engine:
            return self.engine.gen_move(color)
        return None

    def get_board_state(self):
        if self.engine:
            return self.engine.show_board()
        return "No Engine"

    def reset(self):
        if self.engine:
            self.engine.clear_board()

    def set_size(self, size):
        self.size = size
        if self.engine:
            self.engine.set_board_size(size)
            self.engine.clear_board()

    def close(self):
        if self.engine:
            self.engine.close()

# Global instance for simplicity
game_instance = GameManager()
