import { DiseaseResult } from '@/types/disease';
import { SeverityBadge } from './SeverityBadge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Microscope, 
  AlertCircle, 
  Droplets, 
  Shield, 
  Clock,
  IndianRupee,
  Leaf,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface DiagnosisResultProps {
  result: DiseaseResult;
  imageUrl: string | null;
}

export function DiagnosisResult({ result, imageUrl }: DiagnosisResultProps) {
  const isHealthy = result.id === 'healthy';

  return (
    <div className="space-y-4 animate-fade-up">
      {/* Main Result Card */}
      <Card className="overflow-hidden shadow-soft border-0">
        <div className={cn(
          "p-4",
          isHealthy ? "bg-severity-low/10" : result.severity === 'high' ? "bg-destructive/10" : "bg-severity-medium/10"
        )}>
          <div className="flex items-start gap-4">
            {imageUrl && (
              <div className="shrink-0 h-20 w-20 rounded-xl overflow-hidden border-2 border-card shadow-md">
                <img src={imageUrl} alt="Analyzed leaf" className="h-full w-full object-cover" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <SeverityBadge severity={result.severity} size="md" />
                <span className="text-xs text-muted-foreground">
                  {Math.round(result.confidence * 100)}% confidence
                </span>
              </div>
              <h2 className="mt-2 font-display text-xl font-bold text-foreground truncate">
                {result.name}
              </h2>
              <p className="text-sm text-muted-foreground italic">{result.scientificName}</p>
            </div>
          </div>
        </div>
        <CardContent className="pt-4">
          <p className="text-sm text-foreground/90 leading-relaxed">
            {result.description}
          </p>
        </CardContent>
      </Card>

      {/* Symptoms */}
      {result.symptoms.length > 0 && (
        <Card className="shadow-soft border-0">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Microscope className="h-5 w-5 text-primary" />
              Symptoms Identified
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {result.symptoms.map((symptom, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <ChevronRight className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Causes */}
      {result.causes.length > 0 && (
        <Card className="shadow-soft border-0">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertCircle className="h-5 w-5 text-severity-medium" />
              Possible Causes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {result.causes.map((cause, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <ChevronRight className="h-4 w-4 mt-0.5 text-severity-medium shrink-0" />
                  <span>{cause}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Treatment Advisory */}
      <Card className="shadow-soft border-0 bg-primary/5">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base text-primary">
            <Shield className="h-5 w-5" />
            Treatment Advisory
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Immediate Actions */}
          <div>
            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
              <Droplets className="h-4 w-4 text-primary" />
              Immediate Actions
            </h4>
            <ul className="space-y-1.5">
              {result.treatment.immediate.map((action, index) => (
                <li key={index} className="flex items-start gap-2 text-sm bg-card rounded-lg p-2">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
                    {index + 1}
                  </span>
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Preventive Measures */}
          <div>
            <h4 className="font-semibold text-sm mb-2 flex items-center gap-2">
              <Leaf className="h-4 w-4 text-primary" />
              Preventive Measures
            </h4>
            <ul className="space-y-1">
              {result.treatment.preventive.map((measure, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <ChevronRight className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                  <span>{measure}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Timing */}
          <div className="flex items-start gap-2 p-3 rounded-lg bg-accent/20 border border-accent/30">
            <Clock className="h-5 w-5 text-accent-foreground shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-sm text-accent-foreground">Application Timing</h4>
              <p className="text-sm text-accent-foreground/80">{result.treatment.timing}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recommended Products */}
      <Card className="shadow-soft border-0">
        <CardHeader className="pb-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <IndianRupee className="h-5 w-5 text-primary" />
            Recommended Products
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {result.treatment.products.map((product, index) => (
              <div key={index} className="p-3 rounded-xl bg-muted/50 border border-border">
                <div className="flex items-center justify-between mb-1">
                  <h5 className="font-medium text-sm">{product.name}</h5>
                  <span className={cn(
                    "text-xs px-2 py-0.5 rounded-full font-medium",
                    product.type === 'organic' && "bg-severity-low/20 text-severity-low",
                    product.type === 'chemical' && "bg-severity-medium/20 text-severity-medium",
                    product.type === 'biological' && "bg-primary/20 text-primary"
                  )}>
                    {product.type}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-1">Dosage: {product.dosage}</p>
                <p className="text-xs">
                  Cost: <span className={cn(
                    "font-medium",
                    product.cost === 'low' && "text-severity-low",
                    product.cost === 'medium' && "text-severity-medium",
                    product.cost === 'high' && "text-destructive"
                  )}>
                    {product.cost.charAt(0).toUpperCase() + product.cost.slice(1)}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
