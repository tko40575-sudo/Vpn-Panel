const express = require('express');
const { exec } = require('child_process');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/search', (req, res) => {
    const { protocol, serverUrl, username, password, targetId } = req.body;

    if (protocol === 'vless') {
        // Python ကို လှမ်းခိုင်းခြင်း
        const command = `python vless_check.py "${serverUrl}" "${username}" "${password}" "${targetId}"`;
        exec(command, (error, stdout) => {
            if (error) return res.status(500).json({ error: "X-UI ဆာဗာ ချိတ်ဆက်မှု ကျရှုံးပါသည်" });
            const output = stdout.trim().split('|');
            if (output[0] === "Error") return res.status(400).json({ error: output[3].replace(/_/g, " ") || "ရှာမတွေ့ပါ" });
            res.json({ used: output[0], total: output[1], expire: output[2], key: output[3] });
        });
    } else {
        // Go ကို လှမ်းခိုင်းခြင်း
        const command = `go run outline_check.go "${serverUrl}" "${targetId}"`;
        exec(command, (error, stdout) => {
            if (error) return res.status(500).json({ error: "Outline API ချိတ်ဆက်မှု ကျရှုံးပါသည်" });
            const output = stdout.trim().split('|');
            if (output[0] === "Error") return res.status(400).json({ error: output[3].replace(/_/g, " ") || "Key ရှာမတွေ့ပါ" });
            res.json({ used: output[0], total: output[1], expire: output[2], key: output[3] });
        });
    }
});

app.listen(PORT, () => {
    console.log(`Dynamic Admin Panel running on http://localhost:${PORT}`);
});