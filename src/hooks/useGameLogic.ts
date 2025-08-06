import { useState, useCallback } from 'react';
import { GameCard, GameSettings, GameState } from '@/types/game';
import { gameCards } from '@/data/cards';

const defaultSettings: GameSettings = {
  enabledIntensities: ['romantic', 'sensual', 'playful'],
  enabledCategories: ['question', 'action', 'dare'],
  timerEnabled: false,
  soundEnabled: true,
};

export const useGameLogic = () => {
  const [gameState, setGameState] = useState<GameState>({
    currentCard: null,
    cardsPlayed: 0,
    gameStarted: false,
    settings: defaultSettings,
  });

  const [usedCardIds, setUsedCardIds] = useState<string[]>([]);

  const getFilteredCards = useCallback(() => {
    return gameCards.filter(
      card =>
        gameState.settings.enabledIntensities.includes(card.intensity) &&
        gameState.settings.enabledCategories.includes(card.category) &&
        !usedCardIds.includes(card.id)
    );
  }, [gameState.settings, usedCardIds]);

  const drawCard = useCallback(() => {
    const availableCards = getFilteredCards();
    
    if (availableCards.length === 0) {
      // Reset used cards if no more available
      setUsedCardIds([]);
      const resetCards = gameCards.filter(
        card =>
          gameState.settings.enabledIntensities.includes(card.intensity) &&
          gameState.settings.enabledCategories.includes(card.category)
      );
      
      if (resetCards.length === 0) return null;
      
      const randomIndex = Math.floor(Math.random() * resetCards.length);
      const newCard = resetCards[randomIndex];
      setUsedCardIds([newCard.id]);
      return newCard;
    }

    const randomIndex = Math.floor(Math.random() * availableCards.length);
    const newCard = availableCards[randomIndex];
    setUsedCardIds(prev => [...prev, newCard.id]);
    return newCard;
  }, [getFilteredCards, gameState.settings]);

  const startGame = useCallback(() => {
    const firstCard = drawCard();
    setGameState(prev => ({
      ...prev,
      gameStarted: true,
      currentCard: firstCard,
      cardsPlayed: 0,
    }));
    setUsedCardIds([]);
  }, [drawCard]);

  const nextCard = useCallback(() => {
    const newCard = drawCard();
    setGameState(prev => ({
      ...prev,
      currentCard: newCard,
      cardsPlayed: prev.cardsPlayed + 1,
    }));
  }, [drawCard]);

  const skipCard = useCallback(() => {
    nextCard();
  }, [nextCard]);

  const completeCard = useCallback(() => {
    nextCard();
  }, [nextCard]);

  const updateSettings = useCallback((newSettings: GameSettings) => {
    setGameState(prev => ({
      ...prev,
      settings: newSettings,
    }));
  }, []);

  const resetGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      gameStarted: false,
      currentCard: null,
      cardsPlayed: 0,
    }));
    setUsedCardIds([]);
  }, []);

  const endGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      gameStarted: false,
      currentCard: null,
    }));
  }, []);

  return {
    gameState,
    startGame,
    nextCard,
    skipCard,
    completeCard,
    updateSettings,
    resetGame,
    endGame,
    availableCardsCount: getFilteredCards().length,
  };
};