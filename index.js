// ChainLedger Simulator
// Single-file JavaScript implementation (Node.js or browser console compatible)

// User accounts with starting balances
const accounts = {
    Alice: 120,
    Bob: 75,
    Charlie: 40
};

// Transaction history storage
const ledger = [];

// Utility function to log messages
function log(message) {
    console.log(message);
}

// Get current balance safely
function getBalance(user) {
    return accounts[user] || 0;
}

// Update balance helper
function updateBalance(user, amount) {
    accounts[user] = getBalance(user) + amount;
}

// Create a transaction entry
function createTransaction(from, to, amount, type) {
    const timestamp = new Date().toISOString();

    // Validate transfer type
    if (type === "TRANSFER") {
        if (getBalance(from) < amount) {
            log(`Transaction failed: ${from} has insufficient funds`);
            return;
        }

        updateBalance(from, -amount);
        updateBalance(to, amount);
    }

    if (type === "REWARD") {
        updateBalance(to, amount);
    }

    const transaction = {
        id: ledger.length + 1,
        from,
        to,
        amount,
        type,
        timestamp
    };

    ledger.push(transaction);
}

// Print full ledger history
function printLedger() {
    log("\n--- Blockchain Ledger ---");

    ledger.forEach(tx => {
        log(
            `[${tx.id}] ${tx.type} | ${tx.from} -> ${tx.to} | ${tx.amount} | ${tx.timestamp}`
        );
    });
}

// Print all balances
function printBalances() {
    log("\n--- Wallet Balances ---");

    for (const user in accounts) {
        log(`${user}: ${accounts[user]}`);
    }
}

// Simulation runner
function runSimulation() {
    log("Starting ChainLedger Simulator...\n");

    createTransaction("Alice", "Bob", 30, "TRANSFER");
    createTransaction("Bob", "Charlie", 20, "TRANSFER");
    createTransaction("Charlie", "Alice", 10, "TRANSFER");
    createTransaction("Miner", "Alice", 50, "REWARD"); // new account reward
    createTransaction("Alice", "Bob", 500, "TRANSFER"); // invalid attempt

    printLedger();
    printBalances();

    log("\nSimulation completed.");
}

// Start program
runSimulation();
