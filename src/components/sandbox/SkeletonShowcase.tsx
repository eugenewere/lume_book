import React from "react";
import { Skeleton, H2, H3, Card, CardHeader, CardBody } from "../ui";

export const SkeletonShowcase: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="space-y-8">
        <div>
          <H2 size="xl" className="mb-6 text-center">
            Skeleton Components Showcase
          </H2>
        </div>

        {/* Default Skeletons */}
        <Card>
          <CardHeader>
            <H3 size="lg">Default Skeletons</H3>
          </CardHeader>
          <CardBody>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="w-20 text-sm">XS:</span>
                <Skeleton size="xs" className="w-32" />
              </div>
              <div className="flex items-center gap-4">
                <span className="w-20 text-sm">SM:</span>
                <Skeleton size="sm" className="w-40" />
              </div>
              <div className="flex items-center gap-4">
                <span className="w-20 text-sm">MD:</span>
                <Skeleton size="md" className="w-48" />
              </div>
              <div className="flex items-center gap-4">
                <span className="w-20 text-sm">LG:</span>
                <Skeleton size="lg" className="w-56" />
              </div>
              <div className="flex items-center gap-4">
                <span className="w-20 text-sm">XL:</span>
                <Skeleton size="xl" className="w-64" />
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Skeleton Variants */}
        <Card>
          <CardHeader>
            <H3 size="lg">Skeleton Variants</H3>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-3">
                <H3 size="sm">Default</H3>
                <Skeleton variant="default" className="w-full h-16" />
              </div>
              <div className="space-y-3">
                <H3 size="sm">Rectangular</H3>
                <Skeleton variant="rectangular" className="w-full h-16" />
              </div>
              <div className="space-y-3">
                <H3 size="sm">Circular</H3>
                <Skeleton variant="circular" className="w-16 h-16" />
              </div>
              <div className="space-y-3">
                <H3 size="sm">Text (3 lines)</H3>
                <Skeleton variant="text" lines={3} className="w-full" />
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Aspect Ratios */}
        <Card>
          <CardHeader>
            <H3 size="lg">Aspect Ratios</H3>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="space-y-3">
                <H3 size="sm">1:1 (Square)</H3>
                <Skeleton aspectRatio="1:1" className="w-full" />
              </div>
              <div className="space-y-3">
                <H3 size="sm">4:3</H3>
                <Skeleton aspectRatio="4:3" className="w-full" />
              </div>
              <div className="space-y-3">
                <H3 size="sm">16:9</H3>
                <Skeleton aspectRatio="16:9" className="w-full" />
              </div>
              <div className="space-y-3">
                <H3 size="sm">21:9</H3>
                <Skeleton aspectRatio="21:9" className="w-full" />
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Animation Types */}
        <Card>
          <CardHeader>
            <H3 size="lg">Animation Types</H3>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <H3 size="sm">Pulse (Default)</H3>
                <Skeleton animation="pulse" className="w-full h-16" />
              </div>
              <div className="space-y-3">
                <H3 size="sm">Wave</H3>
                <Skeleton animation="wave" className="w-full h-16" />
              </div>
              <div className="space-y-3">
                <H3 size="sm">None</H3>
                <Skeleton animation="none" className="w-full h-16" />
              </div>
            </div>
          </CardBody>
        </Card>

        {/* Card Layout Example */}
        <Card>
          <CardHeader>
            <H3 size="lg">Card Layout Example</H3>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} variant="outline" className="p-4">
                  <div className="space-y-4">
                    <Skeleton aspectRatio="16:9" className="w-full" />
                    <div className="space-y-2">
                      <Skeleton className="w-3/4 h-4" />
                      <Skeleton variant="text" lines={2} className="w-full" />
                    </div>
                    <div className="flex items-center gap-2">
                      <Skeleton variant="circular" className="w-8 h-8" />
                      <Skeleton className="w-20 h-4" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
};
