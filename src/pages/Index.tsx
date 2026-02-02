import { useState, useCallback } from 'react';
import { Header } from '@/components/Header';
import { ImageUploader } from '@/components/ImageUploader';
import { DiagnosisResult } from '@/components/DiagnosisResult';
import { FeatureCard } from '@/components/FeatureCard';
import { Button } from '@/components/ui/button';
import { AnalysisState } from '@/types/disease';
import { getRandomDisease } from '@/data/diseases';
import { 
  Camera, 
  Brain, 
  Pill, 
  Leaf,
  RefreshCw,
  ChevronDown
} from 'lucide-react';

const Index = () => {
  const [analysisState, setAnalysisState] = useState<AnalysisState>({
    status: 'idle',
    imageUrl: null,
    result: null,
    error: null,
  });

  const handleImageSelect = useCallback((file: File) => {
    const imageUrl = URL.createObjectURL(file);
    setAnalysisState({
      status: 'analyzing',
      imageUrl,
      result: null,
      error: null,
    });

    // Simulate AI analysis with delay
    setTimeout(() => {
      const result = getRandomDisease();
      setAnalysisState({
        status: 'complete',
        imageUrl,
        result,
        error: null,
      });
    }, 2500);
  }, []);

  const handleReset = useCallback(() => {
    setAnalysisState({
      status: 'idle',
      imageUrl: null,
      result: null,
      error: null,
    });
  }, []);

  const scrollToUpload = () => {
    document.getElementById('upload-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      {analysisState.status === 'idle' && (
        <section className="relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
          <div className="absolute top-20 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />

          <div className="container relative py-12 sm:py-16 lg:py-20">
            <div className="mx-auto max-w-2xl text-center animate-fade-up">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                <Leaf className="h-4 w-4" />
                <span>Powered by AI</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-4">
                Protect Your Tea Garden with
                <span className="block gradient-text">Smart Disease Detection</span>
              </h1>
              <p className="text-base sm:text-lg text-muted-foreground mb-8 leading-relaxed">
                Instantly diagnose leaf diseases, get severity levels, and receive actionable treatment advice — all from a simple photo.
              </p>
              <Button variant="hero" size="xl" onClick={scrollToUpload}>
                <Camera className="h-5 w-5" />
                Start Scanning
              </Button>
            </div>

            {/* Scroll indicator */}
            <div className="flex justify-center mt-12 animate-bounce">
              <button onClick={scrollToUpload} className="text-muted-foreground hover:text-primary transition-colors">
                <ChevronDown className="h-8 w-8" />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Features Section */}
      {analysisState.status === 'idle' && (
        <section className="container py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FeatureCard
              icon={Camera}
              title="Easy Capture"
              description="Simply take a photo of the affected leaf using your smartphone camera"
            />
            <FeatureCard
              icon={Brain}
              title="AI Analysis"
              description="Advanced machine learning identifies diseases with high accuracy"
            />
            <FeatureCard
              icon={Pill}
              title="Treatment Guide"
              description="Get specific, low-cost treatment recommendations for your region"
            />
          </div>
        </section>
      )}

      {/* Upload Section */}
      <section id="upload-section" className="container py-8">
        <div className="mx-auto max-w-lg">
          {analysisState.status === 'complete' && analysisState.result ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-foreground">
                  Analysis Results
                </h2>
                <Button variant="outline" size="sm" onClick={handleReset}>
                  <RefreshCw className="h-4 w-4 mr-1" />
                  New Scan
                </Button>
              </div>
              <DiagnosisResult result={analysisState.result} imageUrl={analysisState.imageUrl} />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-center mb-4">
                <h2 className="font-display text-xl font-bold text-foreground mb-1">
                  Scan Your Leaf
                </h2>
                <p className="text-sm text-muted-foreground">
                  Take a clear photo of the affected tea leaf
                </p>
              </div>
              <ImageUploader
                onImageSelect={handleImageSelect}
                isAnalyzing={analysisState.status === 'analyzing'}
              />
            </div>
          )}
        </div>
      </section>

      {/* Tips Section */}
      {analysisState.status === 'idle' && (
        <section className="container py-8 pb-16">
          <div className="mx-auto max-w-lg">
            <div className="rounded-2xl bg-secondary/50 p-5 border border-border/50">
              <h3 className="font-display font-semibold mb-3 text-foreground">📸 Tips for Best Results</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Capture the leaf in natural daylight</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Focus on the affected area of the leaf</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Include both healthy and diseased parts if possible</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary">•</span>
                  <span>Avoid shadows and blurry images</span>
                </li>
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-border bg-muted/30 py-6">
        <div className="container text-center">
          <p className="text-sm text-muted-foreground">
            TeaGuard — Supporting Assam's Tea Smallholders
          </p>
          <p className="text-xs text-muted-foreground/70 mt-1">
            Prototype for early disease detection and advisory
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
