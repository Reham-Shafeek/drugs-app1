// @desc    Simple login
// @route   POST /api/login
const login = (req, res) => {
    const { email, password } = req.body;

    if (email === 'admin@test.com' && password === '123456') {
        res.json({ success: true, message: 'Login successful!' });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }
};

module.exports = { login };
