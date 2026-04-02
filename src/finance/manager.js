import { spawn } from "child_process";
import fs from "fs";
import path from "path";

export class FreqtradeManager {
  constructor(projectDir) {
    this.projectDir = projectDir;
    this.dataDir = path.join(projectDir, "freqtrade-data");
    this.venvPath = path.join(projectDir, ".venv-freqtrade");
    this.process = null;
  }

  async start(configName = "config.json") {
    if (this.process) {
      throw new Error("Freqtrade is already running");
    }

    const configPath = path.join(this.dataDir, "user_data", "config", configName);
    if (!fs.existsSync(configPath)) {
      throw new Error(`Config file not found: ${configPath}`);
    }

    const freqtradeBin = path.join(this.venvPath, "bin", "freqtrade");
    
    this.process = spawn(freqtradeBin, [
      "trade",
      "--config", configPath,
      "--userdir", path.join(this.dataDir, "user_data")
    ], {
      cwd: this.projectDir,
      stdio: "pipe"
    });

    this.process.stdout.on("data", (data) => {
      console.log(`[Freqtrade STDOUT] ${data}`);
    });

    this.process.stderr.on("data", (data) => {
      console.error(`[Freqtrade STDERR] ${data}`);
    });

    this.process.on("close", (code) => {
      console.log(`Freqtrade process exited with code ${code}`);
      this.process = null;
    });
  }

  async stop() {
    if (this.process) {
      this.process.kill("SIGINT");
      this.process = null;
    }
  }

  getStatus() {
    return this.process ? "running" : "stopped";
  }

  async getDailySummary() {
    // This would ideally call freqtrade's API or read its database
    // For now, we'll just return a placeholder
    return "Daily Summary: No trades executed yet. Balance: 1000 USDC";
  }
}
