export default class CustomError extends Error {
  status: "SUCCESS" | "ERROR" | "FAIL";
  success: false;
  constructor(
    public message: string,
    public statusCode: number,
  ) {
    super(message);

    this.statusCode = statusCode;
    this.status =
      this.statusCode >= 400 && this.statusCode < 500 ? "FAIL" : "ERROR";
    this.success = false;

    //* Creates a .stack property on targetObject, which when accessed returns
    //*  a string representing the location in the code at which Error.captureStackTrace()
    //*  was called.

    Error.captureStackTrace(this, CustomError);
  }
}
