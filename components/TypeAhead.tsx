"use client";

import { lazy, Suspense } from "react";

import Input from "./Input";

import useTypeAhead from "@/hooks/useTypeAhead";

const RecipesList = lazy(() => import("./RecipesList"));

const RECIPE_LISTBOX_ID = "recipe-listbox";

export default function TypeAhead() {
  const {
    search,
    recipes,
    showRecipes,
    hoveredRecipe,
    setSearch,
    toggleShowRecipes,
    handleKeyDown,
  } = useTypeAhead();

  return (
    <div className="flex flex-col gap-2 items-center justify-center p-5">
      <Input
        value={search}
        onChange={(value: string) => setSearch(value)}
        onFocus={() => toggleShowRecipes(true)}
        onBlur={() => toggleShowRecipes(false)}
        onKeyDown={handleKeyDown}
        listboxId={RECIPE_LISTBOX_ID}
        expanded={showRecipes && recipes.length > 0}
        activeOptionId={
          hoveredRecipe >= 0
            ? `${RECIPE_LISTBOX_ID}-option-${hoveredRecipe}`
            : undefined
        }
      />
      {showRecipes && (
        <Suspense fallback={<div>Loading...</div>}>
          <RecipesList
            listboxId={RECIPE_LISTBOX_ID}
            recipes={recipes}
            hoveredRecipe={hoveredRecipe}
          />
        </Suspense>
      )}
    </div>
  );
}
