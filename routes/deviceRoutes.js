const express = require('express');
const router = express.Router();
const Device = require('../models/Device');
const { protect } = require('../middleware/authMiddleware');

// 1️⃣ تتبع الجهاز للعميل (عام - بدون توكن)
router.get('/track/:query', async (req, res) => {
  try {
    const query = req.params.query.trim();
    const device = await Device.findOne({
      $or: [
        { id: { $regex: new RegExp(`^${query}$`, 'i') } },
        { phone: query }
      ]
    });

    if (!device) {
      return res.status(404).json({ message: 'الجهاز غير موجود' });
    }

    res.json(device);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2️⃣ جلب كل الأجهزة (للأدمن فقط - محمي بـ Token)
router.get('/', protect, async (req, res) => {
  try {
    const devices = await Device.find().sort({ createdAt: -1 });
    res.json(devices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 3️⃣ إضافة جهاز جديد (للأدمن فقط)
router.post('/', protect, async (req, res) => {
  try {
    const { customerName, phone, deviceType, problem, cost, priority, accessories } = req.body;

    const newDevice = new Device({
      id: 'FIX-' + Math.floor(1000 + Math.random() * 9000),
      customerName,
      phone,
      deviceType,
      problem,
      cost,
      priority,
      accessories: accessories || ['بدون ملحقات'],
      date: new Date().toLocaleDateString('ar-EG'),
    });

    const savedDevice = await newDevice.save();
    res.status(201).json(savedDevice);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 4️⃣ تعديل بيانات الجهاز (الحالة، السعر، الملاحظات) (للأدمن فقط)
router.put('/:id', protect, async (req, res) => {
  try {
    const updatedDevice = await Device.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true }
    );

    if (!updatedDevice) {
      return res.status(404).json({ message: 'الجهاز غير موجود' });
    }

    res.json(updatedDevice);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;