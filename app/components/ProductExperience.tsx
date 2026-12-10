"use client";

import {
  createContext,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";

type ProductExperienceValue = {
  activeProduct: number;
  setActiveProduct: Dispatch<SetStateAction<number>>;
};

const ProductExperienceContext =
  createContext<ProductExperienceValue | null>(null);

export function ProductExperienceProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [activeProduct, setActiveProduct] = useState(0);

  return (
    <ProductExperienceContext.Provider
      value={{ activeProduct, setActiveProduct }}
    >
      {children}
    </ProductExperienceContext.Provider>
  );
}

export function useProductExperience() {
  const context = useContext(ProductExperienceContext);

  if (!context) {
    throw new Error(
      "useProductExperience must be used within ProductExperienceProvider"
    );
  }

  return context;
}
