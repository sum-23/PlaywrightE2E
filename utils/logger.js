const { createLogger, format, transports } = require('winston');
const path = require('path');


const timestamp = new Date()
    .toISOString()
    .replace(/[:.]/g, '-')   // make it file-safe
    .replace('T', '_')
    .split('Z')[0];

const logger = createLogger({
    level: 'info',
    format: format.combine(
        format.timestamp(),
        format.printf(({ timestamp, level, message }) => {
            return `${timestamp} [${level.toUpperCase()}] : ${message}`;
        })
    ),
    transports: [
        new transports.Console(),
        new transports.File({ filename: path.join('logs', `test_${timestamp}.log`) })
    ]
});

module.exports = logger;