import { signupService, loginService, logoutService, meService } from "./user.service.js";

export const signup = async (req: any, res: any) => {
  try {
    const result = await signupService(req.body);
    return res.status(result.status).json(result.body);
  } 
  catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Something went wrong";
    const finalMessage = `Error occurred during signup: ${errorMessage}`;
    console.log(finalMessage);
    return res.status(500).json({ success: false, message: finalMessage });
  }
};

export const login = async (req: any, res: any) => {
  try {
    const result = await loginService(req.body);
    if (result.token) {
      res.cookie("TMAT", result.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 7 * 24 * 60 * 60 * 1000,
        path: "/"
      });
    }
    return res.status(result.status).json(result.body);
  } 
  catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Something went wrong";
    const finalMessage = `Error occurred during login: ${errorMessage}`;
    console.log(finalMessage);
    return res.status(500).json({ success: false, message: finalMessage });
  }
};

export const logout = async (req: any, res: any) => {
  try {
    const result = await logoutService();
    res.clearCookie("TMAT", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/"
    });
    return res.status(result.status).json(result.body);
  } 
  catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Something went wrong";
    const finalMessage = `Error occurred during logout: ${errorMessage}`;
    console.log(finalMessage);
    return res.status(500).json({ success: false, message: finalMessage });
  }
};

export const me = async (req: any, res: any) => {
  try {
    const result = await meService(req.user?.userId);
    return res.status(result.status).json(result.body);
  } 
  catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Something went wrong";
    const finalMessage = `Error occurred during fetching profile: ${errorMessage}`;
    console.log(finalMessage);
    return res.status(500).json({ success: false, message: finalMessage });
  }
};
