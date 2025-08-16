"use client";
type MenuItemProps = {
  label: string;
  onClick: () => void;
};
const MenuItem = ({ label, onClick }: MenuItemProps) => {
  return (
    <div
      onClick={onClick}
      className="hover:bg-neutral-300 px-4 py-3 font-semibold transition"
    >
      {label}
    </div>
  );
};

export default MenuItem;
