
const logger = (req, res, next) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] ${req.method} ${req.url}`);
    
    
    if (req.body && typeof req.body === 'object' && Object.keys(req.body).length > 0) {
        console.log('  Тело запроса:', req.body);
    }
    
    next(); 
};

module.exports = logger;