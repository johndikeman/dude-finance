#!/usr/bin/env bash
set -e

# Create freqtrade data directory
mkdir -p freqtrade-data/user_data/strategies
mkdir -p freqtrade-data/user_data/data
mkdir -p freqtrade-data/user_data/config

# Install freqtrade in a venv
python3 -m venv .venv-freqtrade
source .venv-freqtrade/bin/activate
pip install freqtrade ccxt

# Initialize freqtrade user data (if needed)
# .venv-freqtrade/bin/freqtrade create-userdir --userdir freqtrade-data/user_data

echo "Finance setup complete."
