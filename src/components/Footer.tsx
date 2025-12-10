export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <span className="text-sm text-muted-foreground">
              © 2024 StrategAI. All rights reserved.
            </span>
          </div>
          <div className="text-sm text-muted-foreground">
            E-commerce Profit Optimization Platform
          </div>
        </div>
      </div>
    </footer>
  );
}

