import { assetPath } from "../lib/asset";
export const products = [
  {
    name: "COQ RÔTI",
    subtitle: "THE ORIGINAL ROAST",
    description:
      "Golden roasted chicken, seasoned with our signature herbs and slowly cooked to perfection.",
    price: "10,90 €",
    image: assetPath("/images/coq-roti.jpg"),
  },
  {
    name: "COQ RÔTI",
    subtitle: "SIGNATURE EDITION",
    description:
      "Our signature whole roasted chicken, rich in flavour and beautifully caramelised.",
    price: "11,90 €",
    image: assetPath("/images/coq-signature.jpg"),
  },
  {
    name: "COQ RÔTI DEMI",
    subtitle: "HALF PORTION",
    description:
      "A delicious half roasted chicken, perfectly seasoned and freshly served.",
    price: "6,50 €",
    image: assetPath("/images/coq-demi.jpg"),
  },
  {
    name: "COQ PILON",
    subtitle: "THREE PIECES",
    description:
      "Three tender chicken drumsticks, roasted until beautifully golden.",
    price: "3,90 €",
    image: assetPath("/images/coq-pilon.jpg"),
  },
  {
    name: "COQ CUISSES",
    subtitle: "ROASTED CHICKEN THIGHS",
    description:
      "Juicy roasted chicken thighs with a delicious golden finish.",
    price: "3,50 €",
    image: assetPath("/images/coq-cuisses.jpg"),
  },
] as const;
