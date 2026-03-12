#!/bin/bash

# TPA Starter Kit Installer
# One-liner: curl -fsSL https://install.thepromptacademy.com | bash

set -euo pipefail

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Config
REPO_URL="https://github.com/thepromptacademy/starter.git"
MIN_NODE_VERSION=18

# Helper functions
print_success() { echo -e "${GREEN}✓${NC} $1"; }
print_error() { echo -e "${RED}✗${NC} $1"; }
print_info() { echo -e "${BLUE}ℹ${NC} $1"; }
print_warning() { echo -e "${YELLOW}⚠${NC} $1"; }

check_command() {
  command -v "$1" >/dev/null 2>&1
}

get_node_version() {
  node --version | sed 's/v//'
}

version_ge() {
  [ "$(printf '%s\n' "$1" "$2" | sort -V | head -n1)" = "$2" ]
}

# Header
echo ""
echo -e "${BLUE}🔧 TPA Starter Kit Installer${NC}"
echo -e "${BLUE}━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""

# Check git
if check_command git; then
  print_success "git installed"
else
  print_error "git is required but not installed"
  echo "  Install: https://git-scm.com/downloads"
  exit 1
fi

# Check Node.js
if check_command node; then
  NODE_VERSION=$(get_node_version)
  if version_ge "$NODE_VERSION" "$MIN_NODE_VERSION"; then
    print_success "Node.js v${NODE_VERSION} installed"
  else
    print_error "Node.js v${NODE_VERSION} found, but v${MIN_NODE_VERSION}+ required"
    echo "  Install: https://nodejs.org/"
    exit 1
  fi
else
  print_error "Node.js is required but not installed"
  echo "  Install: https://nodejs.org/ (LTS version recommended)"
  exit 1
fi

# Check npm
if check_command npm; then
  print_success "npm installed"
else
  print_error "npm is required but not installed"
  exit 1
fi

# Get project name
echo ""
read -rp "Project name? [tpa-app]: " PROJECT_NAME
PROJECT_NAME=${PROJECT_NAME:-tpa-app}

# Sanitize project name (remove spaces, special chars)
PROJECT_NAME=$(echo "$PROJECT_NAME" | tr -cd '[:alnum:]-_' | tr '[:upper:]' '[:lower:]')

if [ -z "$PROJECT_NAME" ]; then
  PROJECT_NAME="tpa-app"
fi

# Check if directory exists
if [ -d "$PROJECT_NAME" ]; then
  print_error "Directory '$PROJECT_NAME' already exists"
  read -rp "Remove it? [y/N]: " REMOVE_DIR
  if [[ "$REMOVE_DIR" =~ ^[Yy]$ ]]; then
    rm -rf "$PROJECT_NAME"
    print_success "Removed existing directory"
  else
    print_info "Aborting. Choose a different project name."
    exit 1
  fi
fi

# Clone repo
echo ""
print_info "Cloning starter kit..."
git clone --depth 1 "$REPO_URL" "$PROJECT_NAME"
print_success "Cloned to ./$PROJECT_NAME"

# Enter directory
cd "$PROJECT_NAME"

# Install dependencies
echo ""
print_info "Installing dependencies (this may take a minute)..."
npm install
print_success "Dependencies installed"

# Install functions dependencies if functions folder exists
if [ -d "functions" ]; then
  print_info "Installing Firebase Functions dependencies..."
  cd functions && npm install && cd ..
  print_success "Functions dependencies installed"
fi

# Copy .env.example to .env.local
if [ -f ".env.example" ]; then
  cp .env.example .env.local
  print_success "Created .env.local from template"
fi

# Success message
echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN} ✓ TPA Starter Kit installed!${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "Next steps:"
echo ""
echo -e "  ${BLUE}cd $PROJECT_NAME${NC}"
echo -e "  ${BLUE}npm run dev${NC}"
echo ""
echo -e "Then open ${BLUE}http://localhost:3000${NC}"
echo ""

# Check if .env.local needs editing
if [ -f ".env.local" ]; then
  print_warning "Remember to configure your environment variables in .env.local"
  echo "  You'll need Firebase and Appizer credentials to enable all features."
  echo ""
fi

print_info "Happy building! 🚀"
echo ""
