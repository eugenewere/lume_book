import {MetaTags} from "../components/seo/MetaTags.tsx";
import { ImageCard } from '../components/ui/molecules/ImageCard';

export const MyOrderPage = () => {
    return (
        <>
            <MetaTags />
            <section className="relative py-20 overflow-hidden">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                    <ImageCard
                      imageSrc="/path/to/image.jpg"
                      imageAlt="Description of the image"
                      aspectRatio="4/3"
                      onClick={() => console.log('Card clicked')}
                    >
                      <h3 className="text-lg font-semibold">Card Title</h3>
                      <p className="text-gray-600 dark:text-gray-300 mt-2">
                        This is a description that appears below the image.
                      </p>
                    </ImageCard>
                </div>
            </section>
        </>
    )
};