from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Educational RAM contains blocks 0 through 7.
CACHE_SIZE = 4
RAM_SIZE = 8
cache = [-1] * CACHE_SIZE
hits = 0
misses = 0


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/access", methods=["POST"])
def access():
    global hits, misses, cache

    data = request.get_json(silent=True) or {}
    block = data.get("block")

    # Reject missing, non-integer, or out-of-range requests.
    if isinstance(block, bool) or not isinstance(block, int):
        return jsonify({"error": "Enter a whole-number memory block."}), 400

    if block < 0 or block >= RAM_SIZE:
        return jsonify({
            "error": f"Block {block} does not exist in RAM. Valid blocks are 0 to {RAM_SIZE - 1}.",
            "status": "INVALID"
        }), 400

    # Direct-mapped cache: each RAM block has one possible cache line.
    index = block % CACHE_SIZE

    if cache[index] == block:
        hits += 1
        result = "HIT"
        message = f"Cache hit! Block {block} was found in cache line {index}."
    else:
        misses += 1
        old_block = cache[index]
        cache[index] = block

        if old_block == -1:
            message = f"Cache miss! Block {block} was fetched from RAM into cache line {index}."
        else:
            message = (
                f"Cache miss! Block {block} was fetched from RAM. "
                f"Block {old_block} was replaced in cache line {index}."
            )
        result = "MISS"

    total = hits + misses
    return jsonify({
        "status": result,
        "message": message,
        "block": block,
        "cache_index": index,
        "cache": cache,
        "hits": hits,
        "misses": misses,
        "hit_ratio": round(hits * 100 / total, 2),
        "miss_ratio": round(misses * 100 / total, 2)
    })


@app.route("/reset", methods=["POST"])
def reset():
    global hits, misses, cache
    cache = [-1] * CACHE_SIZE
    hits = 0
    misses = 0
    return jsonify({"message": "Simulation reset.", "cache": cache})


if __name__ == "__main__":
    app.run(debug=True)
