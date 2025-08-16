"use client";

type HeadingProps = {
  title: string;
  subtitle?: string;
  center?: boolean;
};
const Heading = ({ title, center, subtitle }: HeadingProps) => {
  return (
    <div className={center ? "text-center" : "text-start"}>
      <div className="font-bold text-2xl">{title}</div>

      <div className="mt-2 font-light text-neutral-500">{subtitle}</div>
    </div>
  );
};

export default Heading;
