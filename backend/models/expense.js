const { ObjectId } = require("mongodb");

const expenseSchema = {
    name: {
        type: "string",
        required: true
    },

    amount: {
        type: "number",
        required: true
    },

    category: {
        type: "string",
        required: true
    },

    date: {
        type: "string",
        required: true
    }
};

module.exports = expenseSchema;
