import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { GameSettings as GameSettingsType, IntensityLevel, CardCategory } from '@/types/game';
import { Button } from '@/components/ui/button';

interface GameSettingsProps {
  settings: GameSettingsType;
  onSettingsChange: (settings: GameSettingsType) => void;
  onStartGame: () => void;
}

const intensityLevels: { value: IntensityLevel; label: string; description: string }[] = [
  { value: 'romantic', label: 'Romantic', description: 'Sweet, loving, and tender' },
  { value: 'sensual', label: 'Sensual', description: 'Intimate touching and caressing' },
  { value: 'playful', label: 'Playful', description: 'Fun, teasing, and flirty' },
  { value: 'passionate', label: 'Passionate', description: 'Intense and heated' },
  { value: 'explicit', label: 'Explicit', description: 'Raw, dirty, and uninhibited' },
];

const cardCategories: { value: CardCategory; label: string }[] = [
  { value: 'question', label: 'Questions' },
  { value: 'action', label: 'Actions' },
  { value: 'dare', label: 'Dares' },
  { value: 'position', label: 'Positions' },
  { value: 'location', label: 'Locations' },
  { value: 'roleplay', label: 'Roleplay' },
];

export const GameSettings: React.FC<GameSettingsProps> = ({
  settings,
  onSettingsChange,
  onStartGame,
}) => {
  const toggleIntensity = (intensity: IntensityLevel) => {
    const newIntensities = settings.enabledIntensities.includes(intensity)
      ? settings.enabledIntensities.filter(i => i !== intensity)
      : [...settings.enabledIntensities, intensity];
    
    onSettingsChange({
      ...settings,
      enabledIntensities: newIntensities,
    });
  };

  const toggleCategory = (category: CardCategory) => {
    const newCategories = settings.enabledCategories.includes(category)
      ? settings.enabledCategories.filter(c => c !== category)
      : [...settings.enabledCategories, category];
    
    onSettingsChange({
      ...settings,
      enabledCategories: newCategories,
    });
  };

  const isStartDisabled = settings.enabledIntensities.length === 0 || settings.enabledCategories.length === 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl text-center">CardPlay Passion</CardTitle>
          <p className="text-center text-muted-foreground">
            Customize your intimate experience
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold mb-4">Intensity Levels</h3>
            <div className="space-y-3">
              {intensityLevels.map((level) => (
                <div
                  key={level.value}
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span className="font-medium">{level.label}</span>
                      <Badge variant="outline" className="text-xs">
                        {level.description}
                      </Badge>
                    </div>
                  </div>
                  <Switch
                    checked={settings.enabledIntensities.includes(level.value)}
                    onCheckedChange={() => toggleIntensity(level.value)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Card Types</h3>
            <div className="grid grid-cols-2 gap-3">
              {cardCategories.map((category) => (
                <div
                  key={category.value}
                  className="flex items-center justify-between p-3 rounded-lg border hover:bg-accent/50 transition-colors"
                >
                  <span className="font-medium">{category.label}</span>
                  <Switch
                    checked={settings.enabledCategories.includes(category.value)}
                    onCheckedChange={() => toggleCategory(category.value)}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-medium">Timer Mode</span>
              <Switch
                checked={settings.timerEnabled}
                onCheckedChange={(checked) =>
                  onSettingsChange({ ...settings, timerEnabled: checked })
                }
              />
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium">Sound Effects</span>
              <Switch
                checked={settings.soundEnabled}
                onCheckedChange={(checked) =>
                  onSettingsChange({ ...settings, soundEnabled: checked })
                }
              />
            </div>
          </div>

          <Button
            onClick={onStartGame}
            disabled={isStartDisabled}
            className="w-full py-6 text-lg font-semibold"
            size="lg"
          >
            Start Playing
          </Button>

          {isStartDisabled && (
            <p className="text-center text-sm text-muted-foreground">
              Please select at least one intensity level and card type to start
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};