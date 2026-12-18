import type { Brand } from "@/lib/types";

const b = (n: number, title: string, file: string): Brand => ({ id: file, title, image: `/brand/clients/${file}.png`, live: true, order: n });

export const brandSeed: Brand[] = [
  b(0, "Oriflame", "oriflame"), b(1, "Mamiba", "mamiba"), b(2, "My Way", "my-way"), b(3, "Farida Osman", "farida-osman"),
  b(4, "CIPE", "cipe"), b(5, "Essence Naturals", "essence-naturals"), b(6, "BYD", "byd"), b(7, "Alexandria National Automotive", "ana"),
  b(8, "Kia", "kia"), b(9, "LA7", "la7"),
];
