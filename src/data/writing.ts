export interface WritingEntry {
  title: string;
  description: string;
  topic: string;
  publishedAt: Date;
  href: string;
  external?: boolean;
}

export const writing: WritingEntry[] = [
  {
    title: "The Temporal Residual: Fast and Effective Retrofitting of Latent Feedback into Pretrained Language Models",
    description:
      "A second residual stream, carried from each token to the next, retrofits latent feedback into a pretrained 4B model with 2,752 new parameters and improves competition-mathematics accuracy over a standard model with the same training.",
    topic: "Latent reasoning",
    publishedAt: new Date("2026-11-22T00:00:00Z"),
    href: "/writing/temporal-residual/",
  },
  {
    title: "Perturbing Inputs Improves Pretraining Distillation",
    description:
      "Distilling on perturbed inputs for part of pretraining improves small language models at 135M and 0.5B, with gains that persist under data reuse, downstream evaluation and weight quantization.",
    topic: "Distillation",
    publishedAt: new Date("2026-10-29T00:00:00Z"),
    href: "/writing/input-perturbation-distillation/",
  },
];
