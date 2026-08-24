const express = require("express");
const { ObjectId } = require("mongodb");

const router = express.Router();


router.get("/", async (req, res) => {

    try {

        const collection =
            req.app.locals.expensesCollection;

        const expenses =
            await collection.find({}).toArray();

        res.json(expenses);

    } catch (error) {

        console.error(
            "Error fetching expenses:",
            error
        );

        res.status(500).json({
            message: "Failed to fetch expenses"
        });

    }

});



router.post("/", async (req, res) => {

    try {

        const {
            name,
            amount,
            category,
            date
        } = req.body;


        if (
            !name ||
            !amount ||
            !category ||
            !date
        ) {

            return res.status(400).json({
                message: "All fields are required"
            });

        }


        const collection =
            req.app.locals.expensesCollection;


        const newExpense = {

            name: name,

            amount: Number(amount),

            category: category,

            date: date,

            createdAt: new Date()

        };


        const result =
            await collection.insertOne(
                newExpense
            );


        res.status(201).json({

            message:
                "Expense added successfully",

            expense: {

                _id: result.insertedId,

                ...newExpense

            }

        });

    } catch (error) {

        console.error(
            "Error adding expense:",
            error
        );

        res.status(500).json({
            message: "Failed to add expense"
        });

    }

});



router.put("/:id", async (req, res) => {

    try {

        const {
            name,
            amount,
            category,
            date
        } = req.body;


        const collection =
            req.app.locals.expensesCollection;


        const result =
            await collection.updateOne(

                {
                    _id:
                        new ObjectId(
                            req.params.id
                        )
                },

                {
                    $set: {

                        name: name,

                        amount:
                            Number(amount),

                        category: category,

                        date: date

                    }
                }

            );


        if (result.matchedCount === 0) {

            return res.status(404).json({

                message:
                    "Expense not found"

            });

        }


        res.json({

            message:
                "Expense updated successfully"

        });

    } catch (error) {

        console.error(
            "Error updating expense:",
            error
        );

        res.status(500).json({

            message:
                "Failed to update expense"

        });

    }

});


router.delete("/:id", async (req, res) => {

    try {

        const collection =
            req.app.locals.expensesCollection;


        const result =
            await collection.deleteOne({

                _id:
                    new ObjectId(
                        req.params.id
                    )

            });


        if (result.deletedCount === 0) {

            return res.status(404).json({

                message:
                    "Expense not found"

            });

        }


        res.json({

            message:
                "Expense deleted successfully"

        });

    } catch (error) {

        console.error(
            "Error deleting expense:",
            error
        );

        res.status(500).json({

            message:
                "Failed to delete expense"

        });

    }

});


module.exports = router;