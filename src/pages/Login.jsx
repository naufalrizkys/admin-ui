function Login() {
  return (
    <div className="min-h-screen bg-special-mainBg flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-sm p-10 w-full max-w-md">
        {/* Logo */}
        <h1 className="text-center text-2xl font-bold tracking-tight mb-8">
          <span className="text-primary">FINE</span>
          <span className="text-defaultBlack">bank.IO</span>
        </h1>

        {/* Form */}
        <form className="flex flex-col gap-4">
          {/* Email */}
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-defaultBlack">
              Email Address
            </label>
            <input
              type="email"
              placeholder="johndoe@email.com"
              className="border border-gray-05 rounded-md px-4 py-2 text-sm outline-none focus:border-primary transition"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center">
              <label className="text-sm font-medium text-defaultBlack">
                Password
              </label>
              <a href="#" className="text-xs text-primary hover:underline">
                Forgot Password?
              </a>
            </div>
            <div className="relative">
              <input
                type="password"
                placeholder="••••••••••••••"
                className="w-full border border-gray-05 rounded-md px-4 py-2 text-sm outline-none focus:border-primary transition pr-10"
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-03 cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </span>
            </div>
          </div>

          {/* Keep me signed in */}
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="keepSigned"
              className="accent-primary w-4 h-4"
              defaultChecked
            />
            <label htmlFor="keepSigned" className="text-sm text-defaultBlack">
              Keep me signed in
            </label>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="bg-primary text-white rounded-md py-2.5 text-sm font-semibold hover:opacity-90 transition mt-1"
          >
            Login
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <hr className="flex-1 border-gray-06" />
          <span className="text-xs text-gray-03">or sign in with</span>
          <hr className="flex-1 border-gray-06" />
        </div>

        {/* Google Button */}
        <button className="w-full flex items-center justify-center gap-2 border border-gray-06 bg-gray-06 rounded-md py-2.5 text-sm font-medium text-defaultBlack hover:bg-gray-05 transition">
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          Continue with Google
        </button>

        {/* Create account */}
        <p className="text-center mt-6 text-sm">
          <a href="#" className="text-primary hover:underline">
            Create an account
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;
