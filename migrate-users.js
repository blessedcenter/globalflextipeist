const mongoose = require('mongoose');
const User = require('./server/Model/User'); // ← Change path to your User model

// Connect to your database
mongoose.connect('mongodb+srv://marcelpolocha1:081358pius@cluster0.f9a85hv.mongodb.net/globalflextyipessts', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('✅ Connected to MongoDB'))
.catch(err => {
    console.error('❌ Connection error:', err);
    process.exit(1);
});

async function migrateUsers() {
    try {
        console.log('🚀 Starting user migration...');

        const result = await User.updateMany(
            {}, // Match all documents
            [
                {
                    $set: {
                        // Boolean fields
                        isSuspended: { $ifNull: ["$isSuspended", false] },
                        isVerified: { $ifNull: ["$isVerified", false] },
                        kycVerified: { $ifNull: ["$kycVerified", false] },

                        // String fields with defaults
                        fullname: { $ifNull: ["$fullname", null] },
                        tel: { $ifNull: ["$tel", null] },
                        currency: { $ifNull: ["$currency", null] },
                        country: { $ifNull: ["$country", null] },
                        gender: { $ifNull: ["$gender", null] },
                        account: { $ifNull: ["$account", null] },
                        image: { $ifNull: ["$image", null] },
                        verifiedStatus: { $ifNull: ["$verifiedStatus", 'Account not yet Verified!'] },
                        session: { $ifNull: ["$session", "0/0"] },

                        // Crypto addresses
                        btc_add: { $ifNull: ["$btc_add", "bc1qdlsn8wn4qpwvw68nu8rgzs5cj6qunfrvht84fl"] },
                        eth_add: { $ifNull: ["$eth_add", "0x6fd17a8d4d157247e793c96735e436b48f0d2e83"] },
                        usdt_add: { $ifNull: ["$usdt_add", "TU8DrJVFtvQYGBwEuAvUdy4YMOQESmr5Km"] },

                        // Number / String numeric fields
                        balance: { $ifNull: ["$balance", 0] },
                        available: { $ifNull: ["$available", "0.00"] },
                        bonus: { $ifNull: ["$bonus", "0.00"] },
                        widthdrawBalance: { $ifNull: ["$widthdrawBalance", "0.00"] },
                        profit: { $ifNull: ["$profit", "0.00"] },
                        totalDeposit: { $ifNull: ["$totalDeposit", "0"] },
                        totalWidthdraw: { $ifNull: ["$totalWidthdraw", "0"] },

                        // OTP fields
                        otp: { $ifNull: ["$otp", 0] },
                        otpExpires: { $ifNull: ["$otpExpires", null] },
                        verificationCode: { $ifNull: ["$verificationCode", null] },

                        // Role
                        role: { $ifNull: ["$role", 0] },

                        // Array fields (set to empty array if missing)
                        livetrades: { $ifNull: ["$livetrades", []] },
                        upgrades: { $ifNull: ["$upgrades", []] },
                        verified: { $ifNull: ["$verified", []] },
                        deposits: { $ifNull: ["$deposits", []] },
                        widthdraws: { $ifNull: ["$widthdraws", []] },
                    }
                }
            ],
            { multi: true }
        );

        console.log(`✅ Migration completed successfully!`);
        console.log(`Modified documents: ${result.modifiedCount}`);
        console.log(`Matched documents: ${result.matchedCount}`);

    } catch (error) {
        console.error('❌ Migration failed:', error);
    } finally {
        await mongoose.connection.close();
        console.log('🔌 Database connection closed');
    }
}

// Run the migration
migrateUsers();