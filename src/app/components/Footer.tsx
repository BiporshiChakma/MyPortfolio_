
const Footer = () => {
  return (
    <footer className="w-full bg-black px-6 py-20 text-white">
      <div className="mx-auto max-w-[1008px]">

        {/* Footer Top Section */}
        <div className="flex flex-col justify-between gap-10 sm:flex-row sm:items-start">

          {/* About */}
          <div className="max-w-[430px]">
            <h2 className="text-2xl font-bold">
              Biporshi Chakma
            </h2>

            <p className="mt-4 text-[13px] leading-[19px] text-white">
              A Frontend focused Web Developer building the Frontend of Websites and
              <br className="hidden sm:block" />
              Web Applications that leads to the success of the overall product
            </p>
          </div>

          {/* Social Links */}
          <div>
            <h2 className="text-2xl font-bold">
              Social
            </h2>

            <div className="mt-4 flex items-center gap-3">

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="transition hover:text-purple-400"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                  <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.34 18H5.67v-8h2.67v8ZM7 8.93a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1ZM18.33 18h-2.67v-4.22c0-1-.02-2.25-1.37-2.25-1.37 0-1.58 1.07-1.58 2.18V18h-2.66v-8h2.56v1.09h.04a2.8 2.8 0 0 1 2.52-1.38c2.69 0 3.19 1.77 3.19 4.07L18.33 18Z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="transition hover:text-purple-400"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                  <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.6-1.56h1.7V3.14C16.5 3.05 15.5 3 14.34 3c-2.45 0-4.13 1.5-4.13 4.26V9.6H7.44v3.2h2.77V21h3.29Z" />
                </svg>
              </a>

              {/* GitHub */}
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="transition hover:text-purple-400"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.24-1.62-1.24-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.62 1.21 3.26.92.1-.72.39-1.21.71-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.62 5.23-5.11 5.51.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>

              {/* Twitter */}
              <a
                href="https://twitter.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter"
                className="transition hover:text-purple-400"
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                  <path d="M22 5.92a8.2 8.2 0 0 1-2.36.65 4.12 4.12 0 0 0 1.8-2.27 8.22 8.22 0 0 1-2.61 1 4.1 4.1 0 0 0-7 3.74 11.64 11.64 0 0 1-8.45-4.28 4.1 4.1 0 0 0 1.27 5.47 4.08 4.08 0 0 1-1.86-.51v.05a4.1 4.1 0 0 0 3.29 4.02 4.1 4.1 0 0 1-1.85.07 4.11 4.11 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.41a11.61 11.61 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.68l-.01-.53A8.34 8.34 0 0 0 22 5.92Z" />
                </svg>
              </a>

            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 border-t border-white"></div>

        {/* Copyright */}
        <div className="pt-6 text-center">
          <p className="text-sm font-semibold sm:text-base">
            © Copyright 2025 . Made by Biporshi Chakma
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
