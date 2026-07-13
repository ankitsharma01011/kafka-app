const chalk = require("chalk");

const logger = {
  // Success
  success: (message) => {
    console.log(chalk.green("✅"), chalk.green.bold(message));
  },

  // Error
  error: (message) => {
    console.log(chalk.red("❌"), chalk.red.bold(message));
  },

  // Info
  info: (message) => {
    console.log(chalk.blue("ℹ️ "), chalk.blue(message));
  },

  // Warning
  warn: (message) => {
    console.log(chalk.yellow("⚠️ "), chalk.yellow(message));
  },

  // Log with label
  label: (label, value) => {
    console.log(chalk.cyan(`   ${label}:`), chalk.white(value));
  },

  // Section header
  section: (title) => {
    console.log("\n" + chalk.bgCyan.black(` ${title} `) + "\n");
  },

  // Message consumed
  consumed: (data) => {
    console.log(chalk.green("✅ Message Consumed:"));
    console.log(chalk.cyan("   Topic:"), chalk.white(data.topic));
    console.log(chalk.cyan("   Partition:"), chalk.white(data.partition));
    console.log(chalk.cyan("   Offset:"), chalk.white(data.offset));
    console.log(chalk.cyan("   Timestamp:"), chalk.white(data.timestamp));
    console.log(chalk.cyan("   Data:"), chalk.green(JSON.stringify(data.data, null, 2)));
    console.log(chalk.gray("   ---"));
  },

  // Database saved
  saved: (table) => {
    console.log(chalk.yellow(`💾 Saved to PostgreSQL (${table})\n`));
  },

  // Divider
  divider: () => {
    console.log(chalk.gray("━".repeat(60)));
  },
};

module.exports = logger;
