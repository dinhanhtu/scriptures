function Footer() {
  return (
    <footer className="border-t border-rule">
      <div className="max-w-[1440px] mx-auto px-6 md:px-16 py-6 flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <p>{`© ${new Date().getFullYear()} Sách Kinh`}</p>
        <p>
          Thực hiện bởi <span className="font-semibold text-ink">DAT</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
