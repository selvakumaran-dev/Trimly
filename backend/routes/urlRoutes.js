import express from 'express';
import {
    shortenUrl,
    redirectUrl,
    getUrlStats,
    toggleUrlStatus
} from '../controllers/urlController.js';


const router = express.Router();

// Health check
router.get('/api/health', (req, res) => {
    res.json({ status: 'active', service: 'trimly-core' });
});

// URL shortening routes
router.post('/api/shorten', shortenUrl);
router.get('/api/stats/:shortCode', getUrlStats);
router.patch('/api/disable/:shortCode', toggleUrlStatus);
router.get('/:shortCode', redirectUrl);

export default router;
