// Central image registry. Maps the `image_url` string stored in the DB
// to an actual bundled image asset.
import mangoes from "@/assets/products/mangoes.jpg";
import bananas from "@/assets/products/bananas.jpg";
import pomegranate from "@/assets/products/pomegranate.jpg";
import guava from "@/assets/products/guava.jpg";
import tomatoes from "@/assets/products/tomatoes.jpg";
import onions from "@/assets/products/onions.jpg";
import potatoes from "@/assets/products/potatoes.jpg";
import coriander from "@/assets/products/coriander.jpg";
import spinach from "@/assets/products/spinach.jpg";
import milk from "@/assets/products/milk.jpg";
import curd from "@/assets/products/curd.jpg";
import paneer from "@/assets/products/paneer.jpg";
import eggs from "@/assets/products/eggs.jpg";
import rice from "@/assets/products/rice.jpg";
import atta from "@/assets/products/atta.jpg";
import dal from "@/assets/products/dal.jpg";
import bread from "@/assets/products/bread.jpg";
import chapati from "@/assets/products/chapati.jpg";
import biscuits from "@/assets/products/biscuits.jpg";
import namkeen from "@/assets/products/namkeen.jpg";
import chips from "@/assets/products/chips.jpg";
import chocolate from "@/assets/products/chocolate.jpg";
import cola from "@/assets/products/cola.jpg";
import mangoJuice from "@/assets/products/mango-juice.jpg";
import tea from "@/assets/products/tea.jpg";
import coffee from "@/assets/products/coffee.jpg";
import water from "@/assets/products/water.jpg";
import toothpaste from "@/assets/products/toothpaste.jpg";
import soap from "@/assets/products/soap.jpg";
import shampoo from "@/assets/products/shampoo.jpg";
import dishwash from "@/assets/products/dishwash.jpg";
import detergent from "@/assets/products/detergent.jpg";
import tissue from "@/assets/products/tissue.jpg";

const REGISTRY: Record<string, string> = {
  mangoes, bananas, pomegranate, guava,
  tomatoes, onions, potatoes, coriander, spinach,
  milk, curd, paneer, eggs,
  rice, atta, dal,
  bread, chapati,
  biscuits, namkeen, chips, chocolate,
  cola, "mango-juice": mangoJuice, tea, coffee, water,
  toothpaste, soap, shampoo,
  dishwash, detergent, tissue,
};

export function productImage(key: string | null | undefined): string | null {
  if (!key) return null;
  return REGISTRY[key] ?? null;
}
