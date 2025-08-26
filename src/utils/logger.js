const LOG_LEVELS={error:0,warn:1,info:2,debug:3};
const levelName=process.env.LOG_LEVEL||'info';
const currentLevel=LOG_LEVELS[levelName]||LOG_LEVELS.info;
function formatTimestamp(){return new Date().toISOString();}
function log(level,msg, ...args){if(LOG_LEVELS[level]>currentLevel)return;const prefix=[formatTimestamp(),level.toUpperCase()].join(' ');const output=[prefix,msg].concat(args).join(' ');switch(level){case 'error':console.error(output);break;case 'warn':console.warn(output);break;case 'debug':console.debug(output);break;default:console.log(output);}}
module.exports={error:(msg,...args)=>log('error',msg,...args),warn:(msg,...args)=>log('warn',msg,...args),info:(msg,...args)=>log('info',msg,...args),debug:(msg,...args)=>log('debug',msg,...args)};