from flask import Flask, jsonify, request, send_from_directory
from game_logic import game_instance
import os

app = Flask(__name__, static_folder="../client")

@app.route('/')
def index():
    return send_from_directory(app.static_folder, 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory(app.static_folder, path)

@app.route('/api/reset', methods=['POST'])
def reset_game():
    data = request.json
    size = data.get('size', 19)
    game_instance.set_size(size)
    return jsonify({"status": "ok", "message": "Game reset"})

@app.route('/api/play', methods=['POST'])
def play_move():
    data = request.json
    color = data.get('color')
    vertex = data.get('vertex') # Expected format like "Q16" or "D4"
    
    success, msg = game_instance.play_move(color, vertex)
    if success:
        return jsonify({"status": "ok", "message": msg})
    else:
        return jsonify({"status": "error", "message": msg}), 400

@app.route('/api/genmove', methods=['POST'])
def gen_move():
    data = request.json
    color = data.get('color')
    
    move = game_instance.gen_move(color)
    if move:
        return jsonify({"status": "ok", "move": move})
    else:
        return jsonify({"status": "error", "message": "Failed to generate move"}), 500

@app.route('/api/board', methods=['GET'])
def get_board():
    # Helper to see board state in console/logs
    board_str = game_instance.get_board_state()
    return jsonify({"status": "ok", "board": board_str})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
