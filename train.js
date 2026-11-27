export default async function handler(req, res) {
    const trainNumber = req.query.number;

    if (!trainNumber || !/^\d{5}$/.test(trainNumber)) {
        return res.status(400).json({
            error: "Enter a valid 5-digit train number"
        });
    }

    const apiKey = process.env.RAILWAY_API_KEY;

    if (!apiKey) {
        return res.status(500).json({
            error: "API key not configured"
        });
    }

    try {
        const response = await fetch(
            `https://railway-engine.apkscope.workers.dev/v1/train/${trainNumber}/status`,
            {
                headers: {
                    "x-api-key": apiKey,
                    "accept": "application/json"
                }
            }
        );

        const result = await response.json();

        return res.status(response.status).json(result);

    } catch (error) {
        return res.status(500).json({
            error: "Unable to fetch train status"
        });
    }
}