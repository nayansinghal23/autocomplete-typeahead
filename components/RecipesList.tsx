"use client";

import { useEffect } from "react";

interface IRecipesListProps {
  listboxId: string;
  recipes: string[];
  hoveredRecipe: number;
}

export default function RecipesList({
  listboxId,
  recipes,
  hoveredRecipe,
}: IRecipesListProps) {
  useEffect(() => {
    if (hoveredRecipe < 0) return;
    const el = document.getElementById(`${listboxId}-option-${hoveredRecipe}`);
    el?.scrollIntoView({ block: "nearest", behavior: "auto" });
  }, [hoveredRecipe, listboxId]);

  return (
    <ul
      id={listboxId}
      className="list-none w-1/3 border border-black rounded-md max-h-[400px] overflow-y-auto"
      role="listbox"
      tabIndex={-1}
    >
      {recipes.map((recipe, index) => (
        <li
          key={index}
          id={`${listboxId}-option-${index}`}
          role="option"
          aria-selected={hoveredRecipe === index}
          className={`text-md hover:cursor-pointer hover:bg-gray-200 p-2 rounded-md ${hoveredRecipe === index ? "bg-gray-200" : ""}`}
        >
          {recipe}
        </li>
      ))}
    </ul>
  );
}
