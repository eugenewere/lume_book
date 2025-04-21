export type GeneratedStory = {
  id: string;
  title: string;
  previewMode: boolean;
  totalPageCount: number;
  pages: GeneratedStoryPage[];
};

export type GeneratedStoryPage = {
  pageNumber: number;
  text: string[];
  imagePrompt: string;
  imageUrl?: string;
};
