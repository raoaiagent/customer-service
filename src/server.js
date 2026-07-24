const app = require('./app');
const { initializeDatabase } = require('./config/dbInit');

const PORT = process.env.PORT || 8080;

async function startServer() {
  try {
    await initializeDatabase();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed during database initialization:');
    process.exit(1);
  }
}

startServer();
