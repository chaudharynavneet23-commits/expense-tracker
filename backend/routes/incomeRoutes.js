const express = require("express");
const { ObjectId } = require("mongodb");

const router = express.Router();


router.get("/", async (req, res) => {

    try {

        const collection =
            req.app.locals.incomesCollection;

        const incomes =
            await collection.find({}).toArray();

        res.json(incomes);

    } catch (error) {

        console.error(
            "Error fetching incomes:",
            error
        );

        res.status(500).json({
            message: "Failed to fetch incomes"
        });

    }

});



router.post("/", async (req, res) => {

    try {

        const amount =
            Number(req.body.amount);

        if (!amount || amount <= 0) {

            return res.status(400).json({
                message: "Please enter a valid income"
            });

        }

        const collection =
            req.app.locals.incomesCollection;

        const newIncome = {

            amount: amount,

            createdAt: new Date()

        };

        const result =
            await collection.insertOne(
                newIncome
            );

        res.status(201).json({

            message:
                "Income added successfully",

            income: {

                _id: result.insertedId,

                ...newIncome

            }

        });

    } catch (error) {

        console.error(
            "Error adding income:",
            error
        );

        res.status(500).json({
            message: "Failed to add income"
        });

    }

});



router.delete("/:id", async (req, res) => {

    try {

        const collection =
            req.app.locals.incomesCollection;


        const id =
            req.params.id;


        if (!ObjectId.isValid(id)) {

            return res.status(400).json({
                message: "Invalid income ID"
            });

        }


        const result =
            await collection.deleteOne({

                _id: new ObjectId(id)

            });


        if (result.deletedCount === 0) {

            return res.status(404).json({
                message: "Income not found"
            });

        }


        res.json({

            message:
                "Income deleted successfully"

        });

    } catch (error) {

        console.error(
            "Error deleting income:",
            error
        );

        res.status(500).json({

            message:
                "Failed to delete income"

        });

    }

});


module.exports = router;