# dude-finance

A self-improving AI agent fork of `dude` for financial management and quantitative trading using `freqtrade` on Hyperliquid.

## Tech Stack
- **pi-mono-agent**: The underlying coding agent.
- **Freqtrade**: Free, open source crypto trading bot.
- **Nix Flakes**: For dependency management.
- **Discord.js**: For communication with the user.
- **Hyperliquid**: Decentralized exchange for perpetual futures.

## Prerequisites
1. A Discord Bot Token.
2. Google AI subscription and `gcloud` authenticated.
3. GitHub personal access token configured for `gh`.
4. Python 3.13 with `venv` support.

## Setup
1. Clone this repository on your VPS.
2. Run `./setup-finance.sh` to install `freqtrade`.
3. Configure your `freqtrade` settings in `freqtrade-data/user_data/config/config.json`.
4. Run `nix develop` or use the systemd service.
5. Authenticate `gh`:
   ```bash
   gh auth login
   ```
6. Start the agent:
   ```bash
   npm start
   ```

## Discord Commands
- `/finance-status`: Shows current bot status and performance summary.
- `/finance-start`: Starts the `freqtrade` bot.
- `/finance-stop`: Stops the `freqtrade` bot.
- `/finance-set-channel`: Configures the channel for daily updates.
- `/finance-generate-strategy`: Creates a new strategy Python file.
- `!task <description>`: Add a new task to the queue.
- `!tasks`: List all pending tasks.
- `!status`: Show current working directory and queue status.
- `!start`: Start working on the next task in the queue.
- `!restart`: Stop the agent (use with a process manager like `systemd` or `pm2` to auto-restart).

## Self-Improvement
The agent can modify its own code in `src/` and `flake.nix`. When it completes a task, it will automatically:
1. Create a new git branch.
2. Commit the changes.
3. Push to GitHub.
4. Open a Pull Request.
