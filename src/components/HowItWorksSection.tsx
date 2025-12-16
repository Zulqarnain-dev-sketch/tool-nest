import React from 'react';

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="py-20">
      <div className="container-wide">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mb-4">1</div>
            <h3 className="text-xl font-semibold mb-2">Upload Your Image</h3>
            <p className="text-muted-foreground">Start by uploading the image you want to convert or enhance.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mb-4">2</div>
            <h3 className="text-xl font-semibold mb-2">Choose Conversion</h3>
            <p className="text-muted-foreground">Select from a variety of conversion and enhancement options.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mb-4">3</div>
            <h3 className="text-xl font-semibold mb-2">Download Result</h3>
            <p className="text-muted-foreground">Download your new, high-quality image instantly.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
