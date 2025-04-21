import { MetaTags } from "../components/seo/MetaTags";
import { Button } from "../components/ui/Button";

export const TestPage = () => {
  return (
    <>
      <MetaTags title="Test Page" />
      <div className="flex min-h-screen flex-col items-center justify-center bg-gray-100 p-4 dark:bg-gray-900">
        <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg dark:bg-gray-800">
          <h1 className="mb-6 text-3xl font-bold text-primary-600 dark:text-primary-400">
            Tailwind Test Page
          </h1>
          <p className="mb-6 text-gray-700 dark:text-gray-300">
            This page tests Tailwind CSS styling and components.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <Button variant="primary">Primary Button</Button>
            <Button variant="secondary">Secondary Button</Button>
            <Button variant="outline">Outline Button</Button>
            <Button variant="ghost">Ghost Button</Button>
          </div>
          <div className="mt-8 rounded-md bg-green-100 p-4 text-green-800 dark:bg-green-900/20 dark:text-green-400">
            <p className="text-sm font-medium">Tailwind CSS is working!</p>
          </div>
        </div>
      </div>
    </>
  );
};
