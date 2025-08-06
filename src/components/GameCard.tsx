import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GameCard as GameCardType } from '@/types/game';
import { Clock, Users, MapPin, MessageCircle, Zap, Heart } from 'lucide-react';

interface GameCardProps {
  card: GameCardType;
  onSkip: () => void;
  onComplete: () => void;
}

const categoryIcons = {
  question: MessageCircle,
  action: Zap,
  dare: Heart,
  position: Users,
  location: MapPin,
  roleplay: Users,
};

const intensityColors = {
  romantic: 'bg-pink-500/10 text-pink-700 border-pink-200',
  sensual: 'bg-purple-500/10 text-purple-700 border-purple-200',
  playful: 'bg-blue-500/10 text-blue-700 border-blue-200',
  passionate: 'bg-red-500/10 text-red-700 border-red-200',
  explicit: 'bg-orange-500/10 text-orange-700 border-orange-200',
};

export const GameCard: React.FC<GameCardProps> = ({ card, onSkip, onComplete }) => {
  const IconComponent = categoryIcons[card.category];

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="relative overflow-hidden shadow-lg border-2 hover:shadow-xl transition-shadow duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
        
        <CardContent className="relative p-8 text-center space-y-6">
          <div className="flex justify-center items-center space-x-2 mb-4">
            <IconComponent className="w-6 h-6 text-primary" />
            <Badge variant="outline" className={intensityColors[card.intensity]}>
              {card.intensity}
            </Badge>
            <Badge variant="secondary" className="capitalize">
              {card.category}
            </Badge>
          </div>

          <div className="text-lg font-medium leading-relaxed text-foreground min-h-[4rem] flex items-center justify-center">
            {card.text}
          </div>

          {(card.duration || card.props) && (
            <div className="flex justify-center space-x-4 text-sm text-muted-foreground">
              {card.duration && (
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{card.duration}</span>
                </div>
              )}
              {card.props && (
                <div className="flex items-center space-x-1">
                  <span>Props: {card.props.join(', ')}</span>
                </div>
              )}
            </div>
          )}

          <div className="flex space-x-3 pt-4">
            <button
              onClick={onSkip}
              className="flex-1 px-4 py-2 text-sm font-medium text-muted-foreground bg-secondary hover:bg-secondary/80 rounded-md transition-colors duration-200"
            >
              Skip
            </button>
            <button
              onClick={onComplete}
              className="flex-1 px-4 py-2 text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 rounded-md transition-colors duration-200"
            >
              Done
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};