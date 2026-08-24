require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");

require("dns").setServers(["8.8.8.8", "8.8.4.4"]);

const app = express();

const expenseRoutes = require("./routes/expenseRoutes");
const incomeRoutes = require("./routes/incomeRoutes");

app.use(cors());
app.use(express.json());

app.use("/api/expenses", expenseRoutes);
app.use("/api/incomes", incomeRoutes);

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri, {
    tls: true,
    serverSelectionTimeoutMS: 30000
});


async function connectDB() {
    try {
        await client.connect();

        console.log("MongoDB Connected Successfully!")

        const db = client.db("expenseTracker");
        const expensesCollection = db.collection("expenses");
        const incomesCollection = db.collection("incomes");

        app.locals.expensesCollection = expensesCollection;
        app.locals.incomesCollection = incomesCollection;

        app.listen(5000, () => {
            console.log("Server is running on port 5000");
        });

    } catch (error) {
        console.log("MongoDB Connection Error:", error);
    }
}

connectDB();