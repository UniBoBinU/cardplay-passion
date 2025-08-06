import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const Index = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6">
        <Badge variant="secondary" className="mb-4">
          App Updated Successfully
        </Badge>
        <h1 className="text-4xl font-bold mb-4">Your App is Working!</h1>
        <p className="text-xl text-muted-foreground mb-6">
          Ready to build something amazing
        </p>
        <Button onClick={() => alert("Button clicked!")}>
          Test Button
        </Button>
      </div>
    </div>
  );
};

export default Index;
