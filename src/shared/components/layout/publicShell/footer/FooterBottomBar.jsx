const FooterBottomBar = () => {
  return (
    <div className="mt-8 flex flex-col gap-3 border-t border-slate-800 pr-16 pt-5 text-xs text-slate-300 sm:pr-20 md:flex-row md:items-center md:justify-between md:gap-6 lg:pr-24">
      <p>Copyright 2026 HHH Jobs. All rights reserved.</p>
      <p className="md:text-right">
        Designed and developed by{' '}
        <a
          href="https://ultimateitech.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-slate-200 hover:underline focus-visible:underline"
        >
          Ultimate iTech Pvt. Ltd.
        </a>
      </p>
    </div>
  );
};

export default FooterBottomBar;
