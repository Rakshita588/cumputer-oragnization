# Cache Memory Simulator

A simple visual cache memory simulator built with Python, Flask, HTML, CSS and JavaScript.

## Features
- CPU requests memory blocks 0 to 7.
- Four cache lines.
- Direct-mapped cache placement: `cache line = memory block % 4`.
- Cache hit and cache miss detection.
- RAM-to-cache loading and replacement.
- Invalid memory request handling.
- Hit/miss counts and ratios.
- Reset button.

## Requirements
- Python 3.9 or newer
- Flask

## Run on Windows (VS Code / PowerShell)

1. Extract the ZIP file.
2. Open the extracted `Cache-Memory-Simulator` folder in VS Code.
3. Open the terminal in that folder.
4. Install Flask:

   ```bash
   python -m pip install -r requirements.txt
   ```

5. Start the app:

   ```bash
   python app.py
   ```

6. Open this address in your browser:

   http://127.0.0.1:5000

## Try this sequence

Enter these blocks one by one:

`0, 1, 2, 3, 0, 4, 1, 5, 0`

Expected result:
- Total accesses: 9
- Hits: 2
- Misses: 7
- Hit ratio: 22.22%
- Miss ratio: 77.78%

Try entering `8` to see the invalid-memory message. Invalid requests do not change the cache or statistics.

## How direct mapping works

There are 4 cache lines. A RAM block is assigned to:

`cache line = block number % 4`

For example, block 5 maps to cache line 1. If another block mapped to line 1 is loaded, it replaces the previous block in that line.

## Note
This is an educational simulation. The cache and statistics are stored in the Flask server's memory and reset when the server restarts. It is intended for one local user at a time.
