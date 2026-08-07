
interface APIE extends Error {
  statusCode: number;
  isOperational: boolean;
}

// 2. 'extends' Error (taaki super() chale) aur 'implements' APIE (strict typing ke liye)
class ApiError extends Error implements APIE {
  public statusCode: number;
  public isOperational: boolean;

  constructor(statusCode: number, message: string) {
    super(message); 
    this.statusCode = statusCode;
    this.isOperational = true; 

  
    Object.setPrototypeOf(this, new.target.prototype);

    Error.captureStackTrace(this, this.constructor);
  }

 
  static badRequest(message: string = "Bad request") {
    return new ApiError(400, message);
  }
}

export default ApiError