export type Post = {
  title: string;
  platform: "Medium";
  url: string;
  description: string;
};

export const posts: Post[] = [
  {
    title: "Beyond the Basics: Fine-Tuning & Transfer Learning for Peak CNN Performance — Part 1",
    platform: "Medium",
    url: "https://medium.com/@quantaai007/beyond-the-basics-fine-tuning-transfer-learning-for-peak-cnn-performance-part-1-e946539c7f21",
    description:
      "A deep dive into fine-tuning and transfer learning techniques for getting the most out of CNN architectures.",
  },
];
