import type { KeyboardEvent } from "react";
import { useEffect, useState } from "react";

export default function useTypeAhead() {
  const [search, setSearch] = useState<string>("");
  const [showRecipes, setShowRecipes] = useState<boolean>(false);
  const [recipes, setRecipes] = useState<string[]>([]);
  const [hoveredRecipe, setHoveredRecipe] = useState<number>(-1);

  const fetchRecipes = async () => {
    try {
      const response = await fetch(
        `https://dummyjson.com/recipes/search?q=${search}`,
      );
      const data = await response.json();

      if (
        !data ||
        !data.recipes ||
        !Array.isArray(data.recipes) ||
        data.recipes.length === 0
      ) {
        setRecipes([]);
        return;
      }

      setRecipes(data.recipes.map((recipe: any) => recipe.name));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
        fetchRecipes();
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    setHoveredRecipe(-1);
  }, [recipes]);

  const toggleShowRecipes = (value: boolean) => {
    setShowRecipes(value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!showRecipes || recipes.length === 0) return;

    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
    }

    if (e.key === "ArrowDown") {
      setHoveredRecipe((prev) => {
        if (prev < 0) return 0;
        const atLast = prev === recipes.length - 1;
        return atLast ? 0 : prev + 1;
      });
      return;
    }

    if (e.key === "ArrowUp") {
      setHoveredRecipe((prev) => {
        if (prev < 0) return recipes.length - 1;
        return (prev - 1 + recipes.length) % recipes.length;
      });
    }
  };

  return { search, recipes, showRecipes, hoveredRecipe, setSearch, toggleShowRecipes, handleKeyDown };
}
