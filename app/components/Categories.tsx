"use client";

import { TbBeach, TbMountain, TbPool } from "react-icons/tb";
import Container from "./Container";
import {
  GiBarn,
  GiCactus,
  GiCastle,
  GiCaveEntrance,
  GiFishing,
  GiForestCamp,
  GiIsland,
  GiWindmill,
} from "react-icons/gi";
import { MdOutlineVilla } from "react-icons/md";
import CategoryBox from "./CategoryBox";
import { usePathname, useSearchParams } from "next/navigation";
import { FaSkiing } from "react-icons/fa";
import { BsSnow } from "react-icons/bs";
import { IoDiamond } from "react-icons/io5";

export const categories = [
  {
    label: "Beach",
    icon: TbBeach,
    desc: "This property is close to the beach!",
  },
  {
    label: "Windmills",
    icon: GiWindmill,
    desc: "This property is close to the windmills!",
  },
  {
    label: "Modern",
    icon: MdOutlineVilla,
    desc: "This property is close to the modern!",
  },
  {
    label: "Countryside",
    icon: TbMountain,
    desc: "This property is close to the Countryside!",
  },
  {
    label: "Pools",
    icon: TbPool,
    desc: "This property is close to the Pools!",
  },
  {
    label: "Islands",
    icon: GiIsland,
    desc: "This property is close to the Islands!",
  },
  {
    label: "Lake",
    icon: GiFishing,
    desc: "This property is close to the Lake!",
  },
  {
    label: "Skiing",
    icon: FaSkiing,
    desc: "This property is close to the Skiing!",
  },
  {
    label: "Castles",
    icon: GiCastle,
    desc: "This property is close to the Castles!",
  },
  {
    label: "Camping",
    icon: GiForestCamp,
    desc: "This property is close to the Camping!",
  },
  {
    label: "Arctic",
    icon: BsSnow,
    desc: "This property is close to the Arctic!",
  },
  {
    label: "Cave",
    icon: GiCaveEntrance,
    desc: "This property is close to the Cave!",
  },
  {
    label: "Desert",
    icon: GiCactus,
    desc: "This property is close to the Desert!",
  },
  {
    label: "Barns",
    icon: GiBarn,
    desc: "This property is close to the Barns!",
  },
  {
    label: "Lux",
    icon: IoDiamond,
    desc: "This property is close to the Lux!",
  },
];

const Categories = () => {
  const params = useSearchParams();
  const category = params?.get("category");
  const pathName = usePathname();

  const isNamePage = pathName === "/";

  if (!isNamePage) {
    return null;
  }

  return (
    <Container>
      <div className="flex flex-row justify-between items-center bg-white mt-10 border-b overflow-x-auto">
        {categories.map((item) => (
          <CategoryBox
            key={item.label}
            icon={item.icon}
            selected={category === item.label}
            label={item.label}
          />
        ))}
      </div>
    </Container>
  );
};

export default Categories;
