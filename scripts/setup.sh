#!/bin/bash

# CSC Labs Platform Setup Script for Mac/Linux

echo "========================================"
echo "  CSC Labs Platform Setup"
echo "========================================"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Check Node.js installation
echo -e "${YELLOW}Checking Node.js installation...${NC}"
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}✓ Node.js $NODE_VERSION found${NC}"
else
    echo -e "${RED}✗ Node.js not found. Please install Node.js 18+ from https://nodejs.org/${NC}"
    exit 1
fi

# Check npm installation
echo -e "${YELLOW}Checking npm installation...${NC}"
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo -e "${GREEN}✓ npm $NPM_VERSION found${NC}"
else
    echo -e "${RED}✗ npm not found. Please install npm${NC}"
    exit 1
fi

echo ""
echo -e "${YELLOW}Installing dependencies...${NC}"
echo ""

# Install root dependencies
echo -e "${CYAN}Installing root dependencies...${NC}"
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}✗ Failed to install root dependencies${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Root dependencies installed${NC}"

# Install shared package dependencies
echo -e "${CYAN}Installing shared package dependencies...${NC}"
cd packages/shared
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}✗ Failed to install shared package dependencies${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Shared package dependencies installed${NC}"

# Build shared package
echo -e "${CYAN}Building shared package...${NC}"
npm run build
if [ $? -ne 0 ]; then
    echo -e "${RED}✗ Failed to build shared package${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Shared package built${NC}"
cd ../..

# Install backend dependencies
echo -e "${CYAN}Installing backend dependencies...${NC}"
cd apps/backend
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}✗ Failed to install backend dependencies${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Backend dependencies installed${NC}"
cd ../..

# Install frontend dependencies
echo -e "${CYAN}Installing frontend dependencies...${NC}"
cd apps/frontend
npm install
if [ $? -ne 0 ]; then
    echo -e "${RED}✗ Failed to install frontend dependencies${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Frontend dependencies installed${NC}"
cd ../..

echo ""
echo "========================================"
echo "  Setup Environment Variables"
echo "========================================"
echo ""

# Setup backend .env
if [ ! -f "apps/backend/.env" ]; then
    echo -e "${YELLOW}Creating backend .env file...${NC}"
    cp apps/backend/.env.example apps/backend/.env
    echo -e "${GREEN}✓ Backend .env file created${NC}"
    echo -e "${YELLOW}⚠ Please update apps/backend/.env with your MongoDB URI and other credentials${NC}"
else
    echo -e "${GREEN}✓ Backend .env file already exists${NC}"
fi

# Setup frontend .env.local
if [ ! -f "apps/frontend/.env.local" ]; then
    echo -e "${YELLOW}Creating frontend .env.local file...${NC}"
    cp apps/frontend/.env.local.example apps/frontend/.env.local
    echo -e "${GREEN}✓ Frontend .env.local file created${NC}"
else
    echo -e "${GREEN}✓ Frontend .env.local file already exists${NC}"
fi

echo ""
echo "========================================"
echo -e "  ${GREEN}Setup Complete!${NC}"
echo "========================================"
echo ""
echo -e "${YELLOW}Next steps:${NC}"
echo -e "${NC}1. Update apps/backend/.env with your MongoDB URI${NC}"
echo -e "${NC}2. Update apps/backend/.env with your JWT secret${NC}"
echo -e "${NC}3. (Optional) Add M-Pesa credentials to apps/backend/.env${NC}"
echo ""
echo -e "${YELLOW}To start the development servers:${NC}"
echo -e "${CYAN}  npm run dev${NC}"
echo ""
echo -e "${YELLOW}Or start them separately:${NC}"
echo -e "${CYAN}  npm run dev:backend  # Start backend on port 5000${NC}"
echo -e "${CYAN}  npm run dev:frontend # Start frontend on port 3000${NC}"
echo ""
echo -e "${YELLOW}For more information, see SETUP.md${NC}"
echo ""

