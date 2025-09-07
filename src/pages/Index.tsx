// Update this page (the content is just a fallback if you fail to update the page)

import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

const Index = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center space-y-8">
        <div className="space-y-4">
          <h1 className="mb-4 text-4xl font-bold">Welcome to Your Blank App</h1>
          <p className="text-xl text-muted-foreground">Start building your amazing project here!</p>
        </div>
        
        <div className="space-y-4">
          <p className="text-lg text-muted-foreground">Like what you see? Support the development!</p>
          <Button 
            asChild 
            className="bg-paypal hover:bg-paypal-hover text-paypal-foreground font-semibold px-8 py-3 rounded-lg transition-colors duration-200 flex items-center gap-2 mx-auto"
          >
            <a href="https://paypal.me/yourusername" target="_blank" rel="noopener noreferrer">
              <Heart className="w-5 h-5" />
              Donate via PayPal
            </a>
          </Button>
          <p className="text-sm text-muted-foreground">Every contribution helps keep this project alive!</p>
        </div>
      </div>
    </div>
  );
};

export default Index;
