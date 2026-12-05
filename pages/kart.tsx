// @ts-nocheck
/* eslint-disable */
import { useState, useEffect, useRef } from 'react';
import { Trophy, RotateCcw, ArrowLeft, ArrowRight, ArrowUp, Zap } from 'lucide-react';

export default function KartRacingGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'finished'>('menu');
  const [score, setScore] = useState(0);
  const [bestTime, setBestTime] = useState<number | null>(null);
  const [raceTime, setRaceTime] = useState(0);
  const [laps, setLaps] = useState(0);
  const [speed, setSpeed] = useState(0);

  const gameRef = useRef({
    playerX: 200,
    playerY: 400,
    playerAngle: 0,
    playerSpeed: 0,
    playerMaxSpeed: 8,
    trackPosition: 0,
    obstacles: [] as Array<{ x: number; y: number; type: string }>,
    checkpointPassed: false,
    keys: { left: false, right: false, up: false, down: false },
    raceStartTime: 0,
    currentLap: 0,
    maxLaps: 3,
    animationId: null as number | null
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const game = gameRef.current;
      if (e.key === 'ArrowLeft') game.keys.left = true;
      if (e.key === 'ArrowRight') game.keys.right = true;
      if (e.key === 'ArrowUp') game.keys.up = true;
      if (e.key === 'ArrowDown') game.keys.down = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const game = gameRef.current;
      if (e.key === 'ArrowLeft') game.keys.left = false;
      if (e.key === 'ArrowRight') game.keys.right = false;
      if (e.key === 'ArrowUp') game.keys.up = false;
      if (e.key === 'ArrowDown') game.keys.down = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const startGame = () => {
    const game = gameRef.current;
    game.playerX = 200;
    game.playerY = 400;
    game.playerAngle = 0;
    game.playerSpeed = 0;
    game.trackPosition = 0;
    game.checkpointPassed = false;
    game.currentLap = 0;
    game.raceStartTime = Date.now();
    game.obstacles = generateObstacles();

    setGameState('playing');
    setScore(0);
    setRaceTime(0);
    setLaps(0);
    setSpeed(0);

    if (game.animationId) {
      cancelAnimationFrame(game.animationId);
    }
    gameLoop();
  };

  const generateObstacles = () => {
    const obstacles = [];
    for (let i = 0; i < 20; i++) {
      obstacles.push({
        x: Math.random() * 300 + 50,
        y: -i * 300 - Math.random() * 500,
        type: ['cone', 'puddle', 'gift'][Math.floor(Math.random() * 3)]
      });
    }
    return obstacles;
  };

  const gameLoop = () => {
    const game = gameRef.current;
    const canvas = canvasRef.current;
    if (!canvas || gameState === 'finished') return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle input
    if (game.keys.up) {
      game.playerSpeed = Math.min(game.playerSpeed + 0.3, game.playerMaxSpeed);
    } else if (game.keys.down) {
      game.playerSpeed = Math.max(game.playerSpeed - 0.5, 0);
    } else {
      game.playerSpeed = Math.max(game.playerSpeed - 0.1, 0);
    }

    if (game.keys.left && game.playerSpeed > 0) {
      game.playerAngle -= 0.05;
    }
    if (game.keys.right && game.playerSpeed > 0) {
      game.playerAngle += 0.05;
    }

    // Update position
    game.playerX += Math.sin(game.playerAngle) * game.playerSpeed;
    game.playerY -= Math.cos(game.playerAngle) * game.playerSpeed;

    // Keep player in bounds
    game.playerX = Math.max(50, Math.min(350, game.playerX));

    // Track scrolling
    game.trackPosition += game.playerSpeed;

    // Check for lap completion
    const lapLength = 3000;
    if (game.trackPosition > lapLength / 2) {
      game.checkpointPassed = true;
    }
    if (game.trackPosition > lapLength && game.checkpointPassed) {
      game.trackPosition = 0;
      game.checkpointPassed = false;
      game.currentLap++;
      setLaps(game.currentLap);

      if (game.currentLap >= game.maxLaps) {
        const finalTime = ((Date.now() - game.raceStartTime) / 1000).toFixed(2);
        setRaceTime(parseFloat(finalTime));
        setScore(Math.floor(10000 / parseFloat(finalTime)));
        
        if (!bestTime || parseFloat(finalTime) < bestTime) {
          setBestTime(parseFloat(finalTime));
        }
        
        setGameState('finished');
        return;
      }
    }

    // Update race time
    setRaceTime(parseFloat(((Date.now() - game.raceStartTime) / 1000).toFixed(1)));
    setSpeed(Math.round(game.playerSpeed * 20));

    // Clear canvas
    ctx.fillStyle = '#90EE90';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw track
    drawTrack(ctx, game);

    // Draw obstacles
    game.obstacles.forEach((obstacle) => {
      const relY = obstacle.y + game.trackPosition % 300;
      if (relY > -50 && relY < canvas.height + 50) {
        drawObstacle(ctx, obstacle.x, relY, obstacle.type);
      }
    });

    // Draw finish line
    const finishY = -game.trackPosition + 100;
    if (finishY > -50 && finishY < canvas.height + 50) {
      ctx.fillStyle = '#FFFFFF';
      for (let i = 0; i < 10; i++) {
        ctx.fillRect(50 + i * 30, finishY, 15, 20);
        ctx.fillStyle = ctx.fillStyle === '#FFFFFF' ? '#000000' : '#FFFFFF';
      }
    }

    // Draw checkpoint line
    const checkpointY = -game.trackPosition + lapLength / 2 + 100;
    if (checkpointY > -50 && checkpointY < canvas.height + 50) {
      ctx.strokeStyle = '#FF0000';
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 10]);
      ctx.beginPath();
      ctx.moveTo(50, checkpointY);
      ctx.lineTo(350, checkpointY);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Draw player kart
    drawKart(ctx, game);

    game.animationId = requestAnimationFrame(gameLoop);
  };

  const drawTrack = (ctx: CanvasRenderingContext2D, game: any) => {
    // Track background
    ctx.fillStyle = '#808080';
    ctx.fillRect(50, 0, 300, ctx.canvas.height);

    // Track edges
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(50, 0);
    ctx.lineTo(50, ctx.canvas.height);
    ctx.moveTo(350, 0);
    ctx.lineTo(350, ctx.canvas.height);
    ctx.stroke();

    // Center dashed line
    ctx.strokeStyle = '#FFFF00';
    ctx.lineWidth = 2;
    ctx.setLineDash([20, 20]);
    ctx.beginPath();
    const offset = game.trackPosition % 40;
    for (let y = -offset; y < ctx.canvas.height; y += 40) {
      ctx.moveTo(200, y);
      ctx.lineTo(200, y + 20);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Grass edges
    ctx.fillStyle = '#228B22';
    ctx.fillRect(0, 0, 50, ctx.canvas.height);
    ctx.fillRect(350, 0, 50, ctx.canvas.height);
  };

  const drawObstacle = (ctx: CanvasRenderingContext2D, x: number, y: number, type: string) => {
    if (type === 'cone') {
      ctx.fillStyle = '#FF6347';
      ctx.beginPath();
      ctx.moveTo(x, y - 15);
      ctx.lineTo(x - 10, y + 15);
      ctx.lineTo(x + 10, y + 15);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(x - 8, y, 16, 4);
    } else if (type === 'puddle') {
      ctx.fillStyle = '#4169E1';
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.ellipse(x, y, 20, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    } else if (type === 'gift') {
      ctx.fillStyle = '#FFD700';
      ctx.fillRect(x - 12, y - 12, 24, 24);
      ctx.fillStyle = '#FF1493';
      ctx.fillRect(x - 2, y - 12, 4, 24);
      ctx.fillRect(x - 12, y - 2, 24, 4);
    }
  };

  const drawKart = (ctx: CanvasRenderingContext2D, game: any) => {
    ctx.save();
    ctx.translate(game.playerX, 400);
    ctx.rotate(game.playerAngle);

    // Kart body
    ctx.fillStyle = '#FF69B4';
    ctx.fillRect(-20, -25, 40, 50);

    // Kart details
    ctx.fillStyle = '#FFB6C1';
    ctx.fillRect(-15, -20, 30, 15);

    // Wheels
    ctx.fillStyle = '#000000';
    ctx.fillRect(-20, -20, 8, 12);
    ctx.fillRect(12, -20, 8, 12);
    ctx.fillRect(-20, 8, 8, 12);
    ctx.fillRect(12, 8, 8, 12);

    // Driver (Levi!)
    ctx.fillStyle = '#FFE4B5';
    ctx.beginPath();
    ctx.arc(0, -15, 10, 0, Math.PI * 2);
    ctx.fill();

    // Racing number "1"
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('1', 0, 5);

    ctx.restore();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#87CEEB] to-[#98D8E8] flex flex-col items-center justify-center p-4">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap');
      `}</style>

      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-4xl font-bold text-white drop-shadow-lg mb-2" style={{ fontFamily: "'Fredoka', sans-serif" }}>
          🏎️ Levi's Racing Adventure
        </h1>
        <p className="text-white/90 text-sm">Complete 3 laps as fast as you can!</p>
      </div>

      {/* Game Canvas */}
      <div className="relative bg-white rounded-2xl shadow-2xl p-4 mb-4">
        <canvas
          ref={canvasRef}
          width={400}
          height={600}
          className="rounded-lg"
          style={{ background: '#90EE90' }}
        />

        {/* Game UI Overlay */}
        {gameState === 'playing' && (
          <div className="absolute top-6 left-6 right-6 flex justify-between pointer-events-none">
            <div className="bg-white/90 backdrop-blur rounded-lg px-4 py-2 shadow-lg">
              <div className="text-xs font-semibold text-gray-600">LAP</div>
              <div className="text-2xl font-bold text-[#FF69B4]">
                {laps}/{gameRef.current.maxLaps}
              </div>
            </div>
            <div className="bg-white/90 backdrop-blur rounded-lg px-4 py-2 shadow-lg">
              <div className="text-xs font-semibold text-gray-600">TIME</div>
              <div className="text-2xl font-bold text-[#4169E1]">{raceTime.toFixed(1)}s</div>
            </div>
            <div className="bg-white/90 backdrop-blur rounded-lg px-4 py-2 shadow-lg">
              <div className="text-xs font-semibold text-gray-600">SPEED</div>
              <div className="text-2xl font-bold text-[#32CD32]">{speed}</div>
            </div>
          </div>
        )}

        {/* Menu Screen */}
        {gameState === 'menu' && (
          <div className="absolute inset-0 bg-gradient-to-b from-[#FF69B4]/95 to-[#FFB6C1]/95 backdrop-blur-sm rounded-lg flex flex-col items-center justify-center">
            <div className="text-center space-y-6 p-8">
              <div className="text-6xl mb-4">🏁</div>
              <h2 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                Ready to Race?
              </h2>
              <p className="text-white/90 text-sm mb-6 max-w-xs">
                Use arrow keys to steer and accelerate. Complete 3 laps as fast as you can!
              </p>
              
              {bestTime && (
                <div className="bg-white/20 rounded-lg px-6 py-3 mb-4">
                  <div className="text-xs font-semibold text-white/80">BEST TIME</div>
                  <div className="text-3xl font-bold text-[#FFD700]">{bestTime.toFixed(2)}s</div>
                </div>
              )}

              <button
                onClick={startGame}
                className="bg-white text-[#FF69B4] px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform flex items-center gap-2 mx-auto"
              >
                <Zap className="h-5 w-5" />
                Start Race!
              </button>

              <div className="mt-8 space-y-2 text-white/80 text-sm">
                <div className="flex items-center justify-center gap-2">
                  <ArrowUp className="h-4 w-4" /> Accelerate
                </div>
                <div className="flex items-center justify-center gap-2">
                  <ArrowLeft className="h-4 w-4" /> <ArrowRight className="h-4 w-4" /> Steer
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Finish Screen */}
        {gameState === 'finished' && (
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFD700]/95 to-[#FFA500]/95 backdrop-blur-sm rounded-lg flex flex-col items-center justify-center">
            <div className="text-center space-y-6 p-8">
              <div className="text-6xl mb-4">🏆</div>
              <h2 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: "'Fredoka', sans-serif" }}>
                Race Complete!
              </h2>
              
              <div className="space-y-3">
                <div className="bg-white/20 rounded-lg px-6 py-3">
                  <div className="text-xs font-semibold text-white/80">FINISH TIME</div>
                  <div className="text-4xl font-bold text-white">{raceTime.toFixed(2)}s</div>
                </div>

                <div className="bg-white/20 rounded-lg px-6 py-3">
                  <div className="text-xs font-semibold text-white/80">SCORE</div>
                  <div className="text-3xl font-bold text-white">{score}</div>
                </div>

                {bestTime && raceTime <= bestTime && (
                  <div className="text-white font-bold flex items-center justify-center gap-2">
                    <Trophy className="h-5 w-5" />
                    New Best Time!
                  </div>
                )}
              </div>

              <button
                onClick={startGame}
                className="bg-white text-[#FFA500] px-8 py-4 rounded-full font-bold text-lg shadow-xl hover:scale-105 transition-transform flex items-center gap-2 mx-auto mt-6"
              >
                <RotateCcw className="h-5 w-5" />
                Race Again
              </button>

              <button
                onClick={() => {
                  setGameState('menu');
                  if (gameRef.current.animationId) {
                    cancelAnimationFrame(gameRef.current.animationId);
                  }
                }}
                className="text-white underline text-sm mt-4"
              >
                Back to Menu
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Controls Info */}
      {gameState === 'playing' && (
        <div className="bg-white/90 backdrop-blur rounded-xl px-6 py-3 shadow-lg flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <ArrowUp className="h-4 w-4 text-[#32CD32]" />
            <span className="font-semibold">Gas</span>
          </div>
          <div className="flex items-center gap-1">
            <ArrowLeft className="h-4 w-4 text-[#4169E1]" />
            <ArrowRight className="h-4 w-4 text-[#4169E1]" />
            <span className="font-semibold">Steer</span>
          </div>
        </div>
      )}

      {/* Back Button */}
      <button
        onClick={() => window.history.back()}
        className="mt-4 text-white/80 hover:text-white underline text-sm flex items-center gap-1"
      >
        ← Back to Invitation
      </button>
    </div>
  );
}
