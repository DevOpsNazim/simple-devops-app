const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const os = require('os');

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
        <title>DevOps Demo App</title>
        <style>
            body { 
                font-family: Arial, sans-serif; 
                text-align: center; 
                padding: 50px;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
            }
            h1 { font-size: 3em; margin-bottom: 20px; }
            .container { 
                background: rgba(255,255,255,0.1); 
                padding: 30px; 
                border-radius: 10px;
                display: inline-block;
            }
            .info { 
                background: rgba(0,0,0,0.2); 
                padding: 20px; 
                border-radius: 5px;
                margin-top: 20px;
                font-family: monospace;
                text-align: left;
            }
            .success { color: #4ade80; font-weight: bold; }
        </style>
    </head>
    <body>
        <h1>🚀 DevOps Project on Ubuntu</h1>
        <div class="container">
            <h2>Simple Example App</h2>
            <p class="success">✓ Application is running on Minikube!</p>
            <p>This app is deployed with Kubernetes</p>
            <div class="info">
                <p><strong>Pod Name:</strong> <span id="pod"></span></p>
                <p><strong>Hostname:</strong> <span id="hostname"></span></p>
                <p><strong>Time:</strong> <span id="time"></span></p>
                <p><strong>Platform:</strong> Ubuntu + Minikube</p>
            </div>
        </div>
        <script>
            document.getElementById('pod').textContent = process.env.HOSTNAME || 'unknown';
            document.getElementById('hostname').textContent = '${os.hostname()}';
            document.getElementById('time').textContent = new Date().toLocaleString();
        </script>
    </body>
    </html>
  `);
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'healthy', 
    timestamp: new Date().toISOString(),
    pod: process.env.HOSTNAME || 'unknown'
  });
});

// API endpoint
app.get('/api/info', (req, res) => {
  res.json({
    app: 'simple-devops-app',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'production',
    pod: process.env.HOSTNAME || 'unknown',
    host: os.hostname()
  });
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
  console.log(`Health check: http://localhost:${port}/health`);
});
