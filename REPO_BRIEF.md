# dude-finance

`dude-finance` is a fork of `dude`, an AI agent. It acts as a financial manager and quantitative trader using `freqtrade`.

## Key Features
- **Freqtrade Management**: It can start, stop, and monitor a `freqtrade` instance.
- **Strategy Generation**: It can generate custom `freqtrade` strategy files.
- **Hyperliquid Integration**: Configured for cryptocurrency futures trading on Hyperliquid.
- **Recurring Monitoring**: A daily agent summarizes performance and sends updates to Discord.
- **Discord Integration**: Special slash commands for finance management.

## Project Structure
- `src/finance/`: Contains the finance manager and strategy generator logic.
- `freqtrade-data/`: Contains `freqtrade` user data, strategies, and configurations.
- `setup-finance.sh`: Script to install `freqtrade` and dependencies.
- `flake.nix`: Includes `python3` for running `freqtrade`.

## Commands
- `/finance-status`: Shows current bot status and performance summary.
- `/finance-start`: Starts the `freqtrade` bot.
- `/finance-stop`: Stops the `freqtrade` bot.
- `/finance-set-channel`: Configures the channel for daily updates.
- `/finance-generate-strategy`: Creates a new strategy Python file.
