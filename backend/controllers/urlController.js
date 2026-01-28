import { nanoid } from 'nanoid';
import validator from 'validator';
import Url from '../models/Url.js';

export const shortenUrl = async (req, res) => {
    const { originalUrl, customAlias, expiresAt } = req.body;

    if (!originalUrl || !validator.isURL(originalUrl)) {
        return res.status(400).json({ error: 'Invalid original URL' });
    }

    try {
        let shortCode = customAlias || nanoid(5);
        let isUnique = false;
        let attempts = 0;

        while (!isUnique && attempts < 5) {
            const existing = await Url.findOne({ shortCode });
            if (!existing) {
                isUnique = true;
            } else if (!customAlias) {
                shortCode = nanoid(5);
                attempts++;
            } else {
                return res.status(400).json({ error: 'Custom alias already in use' });
            }
        }

        const newUrl = new Url({
            originalUrl,
            shortCode,
            customAlias: customAlias || undefined,
            expiresAt: expiresAt ? new Date(expiresAt) : undefined,
        });

        await newUrl.save();
        res.status(201).json(newUrl);
    } catch (error) {
        console.error('Error shortening URL:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

export const redirectUrl = async (req, res) => {
    const { shortCode } = req.params;

    try {
        const url = await Url.findOneAndUpdate(
            { shortCode, isActive: true },
            { $inc: { clicks: 1 } },
            { new: true }
        );

        if (!url) {
            // Check if it exists but is disabled
            const disabledUrl = await Url.findOne({ shortCode });
            if (disabledUrl) {
                return res.status(403).json({ error: 'This link has been disabled' });
            }
            return res.status(404).json({ error: 'URL not found' });
        }

        if (url.expiresAt && new Date() > url.expiresAt) {
            return res.status(410).json({ error: 'This link has expired' });
        }

        return res.redirect(url.originalUrl);
    } catch (error) {
        console.error('Error during redirection:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

export const getUrlStats = async (req, res) => {
    const { shortCode } = req.params;

    try {
        const url = await Url.findOne({ shortCode });

        if (!url) {
            return res.status(404).json({ error: 'URL not found' });
        }

        res.json({
            clicks: url.clicks,
            createdAt: url.createdAt,
            expiresAt: url.expiresAt,
            isActive: url.isActive,
            originalUrl: url.originalUrl,
            shortCode: url.shortCode
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

export const toggleUrlStatus = async (req, res) => {
    const { shortCode } = req.params;

    try {
        const url = await Url.findOne({ shortCode });

        if (!url) {
            return res.status(404).json({ error: 'URL not found' });
        }

        url.isActive = !url.isActive;
        await url.save();

        res.json({ isActive: url.isActive, message: `URL ${url.isActive ? 'enabled' : 'disabled'} successfully` });
    } catch (error) {
        console.error('Error toggling status:', error);
        res.status(500).json({ error: 'Server error' });
    }
};
