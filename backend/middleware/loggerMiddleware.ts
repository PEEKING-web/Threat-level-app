import  type { Request, Response, NextFunction } from 'express';

const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  // Current time nikal rahe hain
  const time = new Date().toLocaleTimeString();
  
  // Terminal mein sundar sa print karega
  console.log(`🚥 [${time}] Ek nayi ${req.method} request aayi hai URL par: ${req.url}`);

  // next() likhna BOHOT zaroori hai, warna request yahi atak jayegi aur aage controller tak nahi jayegi
  next(); 
};

export { requestLogger };