const db_health = async (req, res) => {
  const start = Date.now();

  try {
    await pool.query("SELECT 1");

    res.json({
      status: "OK",
      uptime: process.uptime(),
      responseTime: `${Date.now() - start}ms`,
      database: "connected",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(500).json({
      status: "ERROR",
      database: "down",
      error: error.message,
    });
  }
};
export { db_health };
