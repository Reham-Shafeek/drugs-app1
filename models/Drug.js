const mongoose = require('mongoose');

const drugSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Drug name is required'],
            trim: true,
        },
        price: {
            type: Number,
            required: [true, 'Drug price is required'],
            min: [0, 'Price cannot be negative'],
        },
        description: {
            type: String,
            default: '',
            trim: true,
        },
        image: {
            type: String,
            default: '',
        },
    },
    {
        timestamps: true,
        toJSON: {
            virtuals: true,
            transform: (doc, ret) => {
                ret.id = ret._id;
                delete ret._id;
                delete ret.__v;
                return ret;
            },
        },
    }
);

const Drug = mongoose.model('Drug', drugSchema);

module.exports = Drug;
