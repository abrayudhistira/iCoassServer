const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

require('dotenv').config();

exports.register = async (req, res) => {
    const {
        username, password, notelpon, tanggal_lahir, jeniskelamin, alamat
    } = req.body;

    if (!username || !password || !notelpon || !tanggal_lahir || !jeniskelamin || !alamat) {
        return res.status(400).json({
            message: 'Semua kolom (username, password, notelpon, tanggal_lahir, jeniskelamin, alamat) wajib diisi.'
        });
    }

    try {
        const usernameTrim = String(username).trim();

        const existing = await db.login.findOne({ where: { username: usernameTrim } });

        if (existing) {
            return res.status(409).json({ message: 'Username sudah terdaftar.' });
        }
        
        const trans = await db.sequelize.transaction();
        try {
            let saltRounds = parseInt(process.env.ROUND, 10);
            if (isNaN(saltRounds) || saltRounds < 4 || saltRounds > 31) {
                console.error('Invalid or missing ROUND environment variable. Defaulting to 10.');
                saltRounds = 10;
            }

            const hashPassword = await bcrypt.hash(password, saltRounds);

            const userPayload = {
                username: usernameTrim,
                password: hashPassword,
                notelpon: notelpon,
                tanggal_lahir: tanggal_lahir,
                jeniskelamin: jeniskelamin,
                alamat: alamat || null,
            };

            const registerUser = await db.login.create(userPayload, { transaction: trans });

            await trans.commit();

            console.log(registerUser);

            return res.status(201).json({
                message: 'Pengguna berhasil didaftarkan.',
            });
        } catch (errTx) {
            await trans.rollback();
            console.error('Transaction error in register:', errTx);
            const errorMsg = errTx && errTx.message ? errTx.message : 'Gagal menyimpan data (transaksi dibatalkan).';
            return res.status(500).json({ message: 'Rollback', error: errorMsg });
        }
    } catch (err) {
        console.error('Register error:', err);
        return res.status(500).json({ message: 'Server error', error: err.message });
    }
}

exports.login = async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: 'Username dan password kosong.' });
        }

        // Asumsi 'db.login' adalah model yang benar
        const foundUser = await db.login.findOne({ where: { username } });

        if (!foundUser) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const isMatch = await bcrypt.compare(password, foundUser.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({
            id: foundUser.id
        },
            process.env.JWT_SECRET,
            { expiresIn: '1d' });

        // --- PENYESUAIAN RESPON UNTUK MATCHING USERMODEL FLUTTER ---
        res.json({
            message: 'Login successful',
            token,
            user: {
                id: foundUser.id,
                username: foundUser.username,
                notelpon: foundUser.notelpon,
                
                // Tambahkan field yang diperlukan oleh Flutter UserModel
                tanggal_lahir: foundUser.tanggal_lahir,
                jeniskelamin: foundUser.jeniskelamin,
                alamat: foundUser.alamat,
            }
        });
        // -----------------------------------------------------------
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
}