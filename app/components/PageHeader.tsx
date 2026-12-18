import Link from "next/link";

interface PageHeaderProps {
  title: string;
  breadcrumb: string;
}

export default function PageHeader({ title, breadcrumb }: PageHeaderProps) {
  return (
    <section className="page-header">
      <div
        className="bg-img"
        style={{
          backgroundImage: "url('/assets/img/bg-img/page-header-bg.png')",
        }}
      ></div>
      <div className="overlay"></div>
      <div className="container">
        <div className="page-header-content">
          <h1 className="title">{title}</h1>
          <h4 className="sub-title">
            <Link className="home" href="/">
              Home{" "}
            </Link>
            <span className="icon">-</span>
            <span className="inner-page"> {breadcrumb}</span>
          </h4>
        </div>
      </div>
    </section>
  );
}
