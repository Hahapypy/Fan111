
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Position, Attempt, GameState } from './types';
import { RING_SIZE, STROKE_WIDTH, MAX_ATTEMPTS, PADDING } from './constants';
import ResultsOverlay from './components/ResultsOverlay';

const App: React.FC = () => {
  const [mousePos, setMousePos] = useState<Position>({ x: 0, y: 0 });
  const [targetPos, setTargetPos] = useState<Position>({ x: 200, y: 200 });
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [gameState, setGameState] = useState<GameState>(GameState.PLAYING);
  const containerRef = useRef<HTMLDivElement>(null);

  const getRandomPosition = useCallback((): Position => {
    const width = window.innerWidth;
    const height = window.innerHeight;
    return {
      x: Math.random() * (width - PADDING * 2) + PADDING,
      y: Math.random() * (height - PADDING * 2) + PADDING,
    };
  }, []);

  // 初始化实验目标位置
  useEffect(() => {
    setTargetPos(getRandomPosition());
  }, [getRandomPosition]);

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleClick = (e: React.MouseEvent) => {
    if (gameState === GameState.FINISHED) return;

    // 计算欧几里得距离（空间坐标偏差）
    const dx = e.clientX - targetPos.x;
    const dy = e.clientY - targetPos.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    const newAttempt: Attempt = {
      id: attempts.length + 1,
      error: Number(distance.toFixed(2)),
    };

    const updatedAttempts = [...attempts, newAttempt];
    setAttempts(updatedAttempts);

    if (updatedAttempts.length >= MAX_ATTEMPTS) {
      setGameState(GameState.FINISHED);
    } else {
      setTargetPos(getRandomPosition());
    }
  };

  const restartGame = () => {
    setAttempts([]);
    setGameState(GameState.PLAYING);
    setTargetPos(getRandomPosition());
  };

  const averageError = attempts.length > 0 
    ? (attempts.reduce((sum, a) => sum + a.error, 0) / attempts.length).toFixed(2)
    : 0;

  return (
    <div 
      ref={containerRef}
      className="relative w-screen h-screen bg-neutral-800 overflow-hidden flex flex-col no-cursor-area"
      onMouseMove={handleMouseMove}
      onClick={handleClick}
    >
      {/* 实验参数控制台 */}
      <div className="absolute top-6 left-6 z-10 text-white pointer-events-none">
        <h1 className="text-2xl font-bold mb-2 opacity-80 tracking-tight">视觉运动定位精度分析</h1>
        <div className="flex gap-4">
          <div className="bg-white/10 px-3 py-1 rounded-md backdrop-blur-sm border border-white/5">
            <span className="text-neutral-400 text-xs uppercase tracking-wider">实验序列:</span>
            <span className="ml-2 font-mono">{attempts.length} / {MAX_ATTEMPTS}</span>
          </div>
          {attempts.length > 0 && (
            <div className="bg-white/10 px-3 py-1 rounded-md backdrop-blur-sm border border-white/5">
              <span className="text-neutral-400 text-xs uppercase tracking-wider">瞬时偏移量:</span>
              <span className="ml-2 font-mono text-blue-400">{attempts[attempts.length - 1].error} px</span>
            </div>
          )}
        </div>
      </div>

      {/* 目标几何中心（质心） */}
      {gameState === GameState.PLAYING && (
        <div 
          className="absolute rounded-full border-blue-500 pointer-events-none transition-all duration-100 ease-out"
          style={{
            width: RING_SIZE,
            height: RING_SIZE,
            borderWidth: STROKE_WIDTH,
            left: targetPos.x - RING_SIZE / 2,
            top: targetPos.y - RING_SIZE / 2,
            boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)'
          }}
        />
      )}

      {/* 测量十字准星 */}
      <div 
        className="absolute pointer-events-none"
        style={{
          left: mousePos.x,
          top: mousePos.y,
        }}
      >
        {/* 水平轴向 */}
        <div 
          className="absolute bg-red-500 opacity-90 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
          style={{
            height: STROKE_WIDTH,
            width: RING_SIZE,
            left: -RING_SIZE / 2,
            top: -STROKE_WIDTH / 2,
          }}
        />
        {/* 垂直轴向 */}
        <div 
          className="absolute bg-red-500 opacity-90 shadow-[0_0_8px_rgba(239,68,68,0.5)]"
          style={{
            width: STROKE_WIDTH,
            height: RING_SIZE,
            left: -STROKE_WIDTH / 2,
            top: -RING_SIZE / 2,
          }}
        />
      </div>

      {/* 分析报告图层 */}
      {gameState === GameState.FINISHED && (
        <ResultsOverlay 
          attempts={attempts} 
          average={Number(averageError)} 
          onRestart={restartGame} 
        />
      )}

      {/* 操作指令 */}
      {gameState === GameState.PLAYING && (
        <div className="absolute bottom-6 w-full text-center pointer-events-none">
          <p className="text-white/30 text-xs uppercase tracking-widest animate-pulse">
            将准星质心与目标几何中心重合以最小化坐标偏移
          </p>
        </div>
      )}
    </div>
  );
};

export default App;
