#!/bin/bash
set -e

# ─────────────────────────────────────────────
#  Helpers
# ─────────────────────────────────────────────
activate_venv() {
    if [[ "$OSTYPE" == "msys" || "$OSTYPE" == "cygwin" || "$OSTYPE" == "win32" ]]; then
        source python-llm/.venv/Scripts/activate
    else
        source python-llm/.venv/bin/activate
    fi
}

check_env() {
    local file="$1"
    local example="$2"
    if [[ ! -f "$file" && -f "$example" ]]; then
        cp "$example" "$file"
        echo "  Created $file from $example — fill in any secret values before running."
    fi
}

# ─────────────────────────────────────────────
#  Install
# ─────────────────────────────────────────────
install_node() {
    echo "▶ Installing Node.js dependencies..."
    check_env node-api/.env node-api/.env.example
    cd node-api
    npm install
    npx prisma generate
    npx prisma db push
    cd ..
    echo "✔ Node.js ready."
}

install_python() {
    echo "▶ Installing Python dependencies..."
    check_env python-llm/.env python-llm/.env.example
    cd python-llm
    python -m venv .venv
    activate_venv
    pip install --upgrade pip -q
    pip install -r requirements.txt -q
    cd ..
    echo "✔ Python ready."
}

install_frontend() {
    echo "▶ Installing frontend dependencies..."
    check_env frontend/.env.local frontend/.env.local.example
    cd frontend
    npm install
    cd ..
    echo "✔ Frontend ready."
}

# ─────────────────────────────────────────────
#  Dev / Start
# ─────────────────────────────────────────────
dev_node() {
    echo "▶ Starting Node API on http://localhost:3005 ..."
    cd node-api
    npm run dev
}

dev_python() {
    echo "▶ Starting Python LLM service on http://localhost:8000 ..."
    cd python-llm
    activate_venv
    uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
}

dev_frontend() {
    echo "▶ Starting frontend on http://localhost:3000 ..."
    cd frontend
    npm run dev
}

# ─────────────────────────────────────────────
#  CLI dispatch
# ─────────────────────────────────────────────
case "$1" in
    # ── install ────────────────────────────
    install-node)      install_node ;;
    install-python)    install_python ;;
    install-frontend)  install_frontend ;;
    install)
        install_node
        install_python
        install_frontend
        echo ""
        echo "🚀 All services installed."
        echo "   Edit python-llm/.env and set HF_TOKEN, then run:"
        echo "   ./setup.sh dev-python   (terminal 1)"
        echo "   ./setup.sh dev-node     (terminal 2)"
        echo "   ./setup.sh dev-frontend (terminal 3)"
        ;;

    # ── dev (aliases: start) ───────────────
    dev-node    | start-node)     dev_node ;;
    dev-python  | start-python)   dev_python ;;
    dev-frontend| start-frontend) dev_frontend ;;

    # ── help ───────────────────────────────
    *)
        echo ""
        echo "Usage: ./setup.sh <command>"
        echo ""
        echo "Install commands:"
        echo "  install              Install all services (Node + Python + Frontend)"
        echo "  install-node         Install Node API dependencies + run Prisma migrations"
        echo "  install-python       Create venv and install Python dependencies"
        echo "  install-frontend     Install Next.js frontend dependencies"
        echo ""
        echo "Dev commands (each runs in its own terminal):"
        echo "  dev-node   | start-node      Start Node API    → http://localhost:3005"
        echo "  dev-python | start-python    Start Python LLM  → http://localhost:8000"
        echo "  dev-frontend| start-frontend Start Frontend    → http://localhost:3000"
        echo ""
        ;;
esac
