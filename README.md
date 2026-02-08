# Go Board Game

This project is a web-based implementation of the classic board game Go (Weiqi/Baduk). It features a client-server architecture where the client handles the user interface and the server manages the game logic and AI interactions.

## Project Structure

```
go-board-game
├── client
│   ├── assets
│   │   ├── black_stone.svg
│   │   └── white_stone.svg
│   ├── css
│   │   └── style.css
│   ├── js
│   │   ├── board.js
│   │   └── game.js
│   └── index.html
├── server
│   ├── ai
│   │   └── gtp_wrapper.py
│   ├── app.py
│   └── game_logic.py
├── requirements.txt
└── README.md
```

## Client

The client application is built using HTML, CSS, and JavaScript. It provides the user interface for the game, allowing players to interact with the board and make moves.

- **index.html**: The main entry point for the client application.
- **css/style.css**: Contains styles for the game board and UI elements.
- **js/board.js**: Handles rendering of the Go board and placement of stones.
- **js/game.js**: Contains game logic, user interactions, and server communication.
- **assets/**: Contains SVG representations of the black and white stones.

## Server

The server application is responsible for managing the game state and handling AI interactions.

- **app.py**: The main entry point for the server application, setting up the server and handling requests.
- **game_logic.py**: Contains the core game logic, including rules for placing stones and checking captures.
- **ai/gtp_wrapper.py**: Wraps the Go AI engine, allowing communication using the Go Text Protocol (GTP).

## Requirements

To run the server, you need to install the required Python dependencies. You can do this by running:

```bash
source .venv/bin/activate
pip install -r requirements.txt
```
## npm dependency
```bash
export ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"
```
## Usage

1. Start the server by running `python server/app.py`.
2. Open the client application by navigating to `client/index.html` in your web browser.
3. Enjoy playing Go against another player or an AI!

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.