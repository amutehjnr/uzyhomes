// const winston = require('winston');
// const path = require('path');

// const fs = require('fs');
// const logDir = path.join(__dirname, '../logs');
// if (!fs.existsSync(logDir)) {
//   fs.mkdirSync(logDir, { recursive: true });
// }

// const logger = winston.createLogger({
//   level: process.env.LOG_LEVEL || 'info',
//   format: winston.format.combine(
//     winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
//     winston.format.errors({ stack: true }),
//     winston.format.json()
//   ),
//   defaultMeta: { service: 'uzyhomes-backend' },
//   transports: [
//     new winston.transports.File({ filename: path.join(__dirname, '../logs/error.log'), level: 'error' }),
//     new winston.transports.File({ filename: path.join(__dirname, '../logs/combined.log') })
//   ]
// });

// logger.add(new winston.transports.Console({
//   format: winston.format.simple()
// }));

// // if (process.env.NODE_ENV !== 'production') {
// //   logger.add(new winston.transports.Console({
// //     format: winston.format.combine(
// //       winston.format.colorize(),
// //       winston.format.printf(({ level, message, timestamp }) => {
// //         return `${timestamp} ${level}: ${message}`;
// //       })
// //     )
// //   }));
// // }

// module.exports = logger;


const winston = require('winston');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: {
    service: 'uzyhomes-backend'
  },
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    })
  ]
});

module.exports = logger;
