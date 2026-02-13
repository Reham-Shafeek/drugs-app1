require('dotenv').config();
const mongoose = require('mongoose');
const Drug = require('./models/Drug');

const seedDrugs = [
    {
        name: 'Aspirin',
        price: 5.99,
        description: 'Pain reliever and fever reducer. Common NSAID.',
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&h=300&fit=crop',
    },
    {
        name: 'Ibuprofen',
        price: 7.49,
        description: 'Nonsteroidal anti-inflammatory drug (NSAID) for pain and inflammation.',
        image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=300&h=300&fit=crop',
    },
    {
        name: 'Paracetamol',
        price: 6.5,
        description: 'Common pain medication and fever reducer (Acetaminophen).',
        image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=300&h=300&fit=crop',
    },
    {
        name: 'Amoxicillin',
        price: 12.99,
        description: 'Antibiotic used to treat a number of bacterial infections.',
        image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=300&h=300&fit=crop',
    },
    {
        name: 'Vitamin C',
        price: 9.99,
        description: 'Essential vitamin and antioxidant supplement.',
        image: 'https://images.pexels.com/photos/3683040/pexels-photo-3683040.jpeg',
    },
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected for seeding...');

        await Drug.deleteMany({});
        console.log('Cleared existing drugs.');

        const inserted = await Drug.insertMany(seedDrugs);
        console.log(`Seeded ${inserted.length} drugs successfully!`);

        await mongoose.connection.close();
        console.log('Database connection closed.');
        process.exit(0);
    } catch (error) {
        console.error('Seeding error:', error.message);
        process.exit(1);
    }
};

seedDB();
