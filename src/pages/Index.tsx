import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GameCard } from '@/components/GameCard';
import { GameSettings } from '@/components/GameSettings';
import { useGameLogic } from '@/hooks/useGameLogic';
import { RotateCcw, Settings, Home } from 'lucide-react';

const Index = () => {
  const {
    gameState,
    startGame,
    skipCard,
    completeCard,
    updateSettings,
    resetGame,
    endGame,
    availableCardsCount,
  } = useGameLogic();

  const [showSettings, setShowSettings] = React.useState(!gameState.gameStarted);

  const handleStartGame = () => {
    startGame();
    setShowSettings(false);
  };

  const handleEndGame = () => {
    endGame();
    setShowSettings(true);
  };

  const handleResetGame = () => {
    resetGame();
    setShowSettings(true);
  };

  if (!gameState.gameStarted || showSettings) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900 flex items-center justify-center p-4">
        <div className="w-full max-w-lg">
          <GameSettings
            settings={gameState.settings}
            onSettingsChange={updateSettings}
            onStartGame={handleStartGame}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900 flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-white/50 dark:bg-black/50 backdrop-blur-sm border-b">
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="bg-white/50">
            Cards Played: {gameState.cardsPlayed}
          </Badge>
          <Badge variant="outline" className="bg-white/50">
            Remaining: {availableCardsCount}
          </Badge>
        </div>
        
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowSettings(true)}
            className="bg-white/50 hover:bg-white/70"
          >
            <Settings className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleResetGame}
            className="bg-white/50 hover:bg-white/70"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleEndGame}
            className="bg-white/50 hover:bg-white/70"
          >
            <Home className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Game Content */}
      <div className="flex-1 flex items-center justify-center p-4">
        {gameState.currentCard ? (
          <GameCard
            card={gameState.currentCard}
            onSkip={skipCard}
            onComplete={completeCard}
          />
        ) : (
          <div className="text-center space-y-4">
            <h2 className="text-2xl font-bold text-muted-foreground">No more cards!</h2>
            <p className="text-muted-foreground">
              You've played all available cards with your current settings.
            </p>
            <Button onClick={handleResetGame} className="mt-4">
              Play Again
            </Button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-4 text-center text-sm text-muted-foreground bg-white/50 dark:bg-black/50 backdrop-blur-sm border-t">
        CardPlay Passion - A more intimate way to connect
      </div>
    </div>
  );
};

export default Index;
